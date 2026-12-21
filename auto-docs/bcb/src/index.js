const fs = require('fs');
const https = require('https');
const http = require('http');
const xml2js = require('xml2js');
const cheerio = require('cheerio');
const path = require('path');

class BCBDataScraper {
    constructor() {
        this.csvData = [];
        this.feedData = [];
        this.informesData = [];

        this.normativeData = [];
        this.archivedArticles = [];

        // Concorrência limitada: acelera a coleta sem abrir centenas de conexões.
        this.downloadConcurrency = 6;
        this.normativeTypeConcurrency = 2;
        this.scopeTerms = ['open finance', 'open banking', 'pix'];

        // Tipos de normativos do BCB para consultar
        this.normativeTypes = [
            'Resolução BCB',
            'Instrução Normativa BCB',
            // 'Circular BCB',
            // 'Comunicado BCB',
            // 'Carta Circular BCB',
            // 'Decisão Conjunta',
            // 'Portaria BCB'
        ];
    }

    // Função para fazer requisições HTTP/HTTPS
    makeRequest(url, binary = false) {
        return new Promise((resolve, reject) => {
            const protocol = url.startsWith('https:') ? https : http;

            protocol.get(url, (res) => {
                if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                    res.resume();
                    return this.makeRequest(new URL(res.headers.location, url).toString(), binary)
                        .then(resolve)
                        .catch(reject);
                }

                if (res.statusCode < 200 || res.statusCode >= 300) {
                    res.resume();
                    return reject(new Error(`HTTP ${res.statusCode}`));
                }

                const chunks = [];

                res.on('data', chunk => chunks.push(chunk));

                res.on('end', () => {
                    const data = Buffer.concat(chunks);
                    resolve(binary ? data : data.toString('utf8'));
                });
            }).on('error', (error) => {
                reject(error);
            });
        });
    }

    async runConcurrent(items, worker, concurrency) {
        const results = new Array(items.length);
        let nextIndex = 0;
        const workerCount = Math.min(concurrency, items.length);

        const runners = Array.from({ length: workerCount }, async () => {
            while (true) {
                const index = nextIndex++;
                if (index >= items.length) return;
                results[index] = await worker(items[index], index);
            }
        });

        await Promise.all(runners);
        return results;
    }

    // Busca o conteúdo completo de uma normativa pelo tipo e número.
    // Neste endpoint, p2 é o número da normativa, e não uma página.
    async fetchBCBData(normativeType, normativeNumber = 1) {
        const encodedType = encodeURIComponent(normativeType);
        const endpoint = ['Comunicado', 'Ato de Diretor', 'Ato do Presidente'].includes(normativeType)
            ? 'exibeoutrasnormas'
            : 'exibenormativo';
        const url = `https://www.bcb.gov.br/api/conteudo/app/normativos/${endpoint}?p1=${encodedType}&p2=${normativeNumber}`;

        console.log(`Buscando: ${normativeType} - Número ${normativeNumber} - url: ${url}`);

        try {
            const response = await this.makeRequest(url);
            const data = JSON.parse(response);

            // Se o conteúdo está vazio, retorna null para indicar fim
            if (!data.conteudo || data.conteudo.length === 0) {
                console.log(`Normativa não encontrada: ${normativeType} número ${normativeNumber}`);
                return null;
            }

            // Processar cada item do conteúdo
            data.conteudo.forEach(item => {
                
                const tipo = item.Tipo || item.tipo || normativeType;
                const numero = item.Numero ?? item.numero ?? normativeNumber;
                const assunto = this.htmlToText(item.Assunto ?? item.assunto ?? item.ementa ?? '');
                const texto = this.htmlToText(item.Texto ?? item.texto ?? '');

                this.csvData.push({
                    tipo,
                    numero_consultado: normativeNumber,
                    titulo: item.Titulo || item.titulo || `${tipo} Nº ${numero}`,
                    numero,
                    data: item.Data || item.data || '',
                    assunto,
                    texto,
                    ementa: assunto,
                    situacao: item.Situacao || item.situacao || '',
                    url: item.Url || item.url ? new URL(item.Url || item.url, 'https://www.bcb.gov.br').toString() : '',
                    id: item.Id || item.id || null,
                    documentos: item.Documentos || item.documentos || null,
                    dou: item.DOU || item.dou || '',
                    data_coleta: new Date().toISOString(),
                    fonte: 'BCB_API'
                });
            });

            return data.conteudo.length;
        } catch (error) {
            console.error(`Erro ao buscar ${normativeType} número ${normativeNumber}:`, error.message);
            return null;
        }
    }

    // Equivalente ao get_normative_txt() do R para uma norma específica.
    async fetchNormativeText(normativeType, normativeNumber) {
        const result = await this.fetchBCBData(normativeType, normativeNumber);
        if (result === null) return null;

        return this.csvData.find(item =>
            item.tipo === normativeType && String(item.numero) === String(normativeNumber)
        ) || null;
    }

    htmlToText(value) {
        if (!value) return '';
        return cheerio.load(`<div>${String(value)}</div>`).text().replace(/\s+/g, ' ').trim();
    }

    isInScope(item) {
        const text = [item.tipo, item.titulo, item.assunto, item.texto, item.ementa]
            .filter(Boolean).join(' ').toLowerCase();
        return this.scopeTerms.some(term => text.includes(term));
    }

    // Buscar todos os dados de um tipo específico até encontrar página vazia
    async fetchAllPagesForType(normativeType) {
        let page = 1;
        let hasData = true;

        while (hasData) {
            const result = await this.fetchBCBData(normativeType, page);

            if (result === null) {
                hasData = false;
            } else {
                page++;
                // Pequeno delay para não sobrecarregar a API
                await new Promise(resolve => setTimeout(resolve, 500));
            }
        }
    }

    // Buscar dados do feed RSS do Open Finance
    async fetchOpenFinanceFeed() {
        console.log('Buscando feed do Open Finance...');
        try {
            const xmlData = await this.makeRequest('https://us5.campaign-archive.com/feed?u=49f5ff8910ce85bdb1d9a7864&id=2c187fce9d');
            const parser = new xml2js.Parser();
            const result = await parser.parseStringPromise(xmlData);

            if (result.rss && result.rss.channel && result.rss.channel[0].item) {
                result.rss.channel[0].item.forEach(item => {
                    // Manter o HTML raw da descrição
                    const rawHtml = item.description ? item.description[0] : '';

                    this.feedData.push({
                        titulo: item.title ? item.title[0] : '',
                        link: item.link ? item.link[0] : '',
                        descricao: rawHtml,
                        data_publicacao: item.pubDate ? item.pubDate[0] : '',
                        guid: item.guid ? item.guid[0]._ || item.guid[0] : '',
                        data_coleta: new Date().toISOString(),
                        fonte: 'OPEN_FINANCE_RSS'
                    });
                });

                console.log(`Coletados ${this.feedData.length} itens do feed Open Finance`);
            }
        } catch (error) {
            console.error('Erro ao buscar feed Open Finance:', error.message);
        }
    }

    // Buscar dados do Repositório de Informes do Open Finance
    async fetchOpenFinanceInformes() {
        console.log('Buscando Repositório de Informes do Open Finance...');
       
        try {
            const filePath = path.join(__dirname, 'index.html');
            
            // readFileSync é síncrono, não precisa de await
            const htmlContent = fs.readFileSync(filePath, 'utf8');
            const $ = cheerio.load(htmlContent);

            // Selecionar todos os links <a> dentro da tabela (#content tr a)
            const links = $('a');

            links.each((index, element) => {
                const link = $(element).attr('href');
                console.log(`[${index + 1}] Verificando link: ${link}`);
                
                if (link && (link.includes('mailchi') || link.includes('campaign-archive')) && !this.informesData.includes(link)) {
                    this.informesData.push(link);
                }
            });

            console.log(`Coletados ${this.informesData.length} informes do Open Finance`);
            const json = JSON.stringify(this.informesData, null, 2);
            const outputDir = path.join(__dirname, '../files/reports');
            fs.mkdirSync(outputDir, { recursive: true });
            fs.writeFileSync(path.join(outputDir, 'links.json'), json, 'utf8');
        } catch (error) {
            console.error('Erro ao buscar Repositório de Informes:', error.message);
        }
    }

    // Buscar artigos arquivados das URLs em dados_url.json
    async fetchArchivedArticles() {
        console.log('Buscando artigos arquivados...');

        try {
            

            // Extrair links do feed para evitar duplicatas
            const feedLinks = this.feedData.map(item => item.link);
            console.log(`Encontradas ${feedLinks.length} URLs de artigos recentes no feed para comparação`);

            const existingUrls = this.informesData.filter(url => feedLinks.includes(url));
            
            console.log(`Artigos arquivados que já existem no feed: ${existingUrls.length}`);

            const results = await this.runConcurrent(
                this.informesData,
                async (url, index) => {
                    try {
                        console.log(`[${index + 1}/${this.informesData.length}] Buscando: ${url}`);
                        const htmlCompleto = await this.makeRequest(url);
                        const $ = cheerio.load(htmlCompleto);
                        const title = $('h1').first().text().trim() || $('[role="main"] h2').first().text().trim() || $('title').text().trim();

                        return {
                            titulo: title,
                            link: url,
                            html_completo: htmlCompleto,
                            data_coleta: new Date().toISOString(),
                            fonte: 'OPEN_FINANCE_ARCHIVED'
                        };
                    } catch (error) {
                        console.error(`  ✗ Erro ao buscar ${url}:`, error.message);
                        return null;
                    }
                },
                this.downloadConcurrency
            );

            this.archivedArticles.push(...results.filter(Boolean));
            const processCount = this.archivedArticles.length;

            console.log(`Coletados ${processCount} artigos arquivados`);

        } catch (error) {
            console.error('Erro ao buscar artigos arquivados:', error.message);
        }
    }

    // Salvar artigos arquivados em HTML (um arquivo por artigo)
    saveArchivedArticlesToHTML() {
        if (this.archivedArticles.length === 0) {
            console.log('Nenhum artigo arquivado para salvar');
            return;
        }

        try {
            let savedCount = 0;

            this.archivedArticles.forEach((item, index) => {
                // Salvar o HTML completo direto da requisição
                fs.writeFileSync(`files/archived_article_${index + 1}.html`, item.html_completo, 'utf8');
                savedCount++;
            });

            // Criar arquivo de índice
            this.createArchivedIndexHTML();

            console.log(`Artigos arquivados salvos em 'files/' - ${savedCount} arquivos criados`);
        } catch (error) {
            console.error('Erro ao salvar artigos arquivados:', error.message);
        }
    }

    // Criar arquivo de índice para artigos arquivados
    createArchivedIndexHTML() {
        try {
            const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Open Finance - Artigos Arquivados</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; background: #f5f5f5; padding: 20px; }
        .container { max-width: 1000px; margin: 0 auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        h1 { color: #333; margin-bottom: 10px; font-size: 28px; }
        .meta { color: #666; font-size: 14px; margin-bottom: 20px; }
        .nav-links { margin-bottom: 20px; }
        .nav-links a { display: inline-block; margin-right: 15px; color: #0066cc; text-decoration: none; }
        .nav-links a:hover { text-decoration: underline; }
        .article-item { margin-bottom: 15px; padding: 15px; border-left: 4px solid #8b4513; background: #faf8f3; border-radius: 4px; transition: background 0.3s; }
        .article-item:hover { background: #f0ebe3; }
        .article-item a { display: block; color: #8b4513; text-decoration: none; font-weight: bold; font-size: 16px; margin-bottom: 8px; }
        .article-item a:hover { text-decoration: underline; }
        .empty { text-align: center; padding: 40px; color: #999; }
        .footer { text-align: center; color: #999; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; }
    </style>
</head>
<body>
    <div class="container">
        <h1>📦 Open Finance - Artigos Arquivados</h1>
        <div class="meta">Total de artigos: ${this.archivedArticles.length} | Gerado em: ${new Date().toLocaleString('pt-BR')}</div>
        
        <div class="nav-links">
            <a href="index.html">← Voltar para Feed Recente</a>
        </div>
        
        ${this.archivedArticles.length > 0 ? `
        ${this.archivedArticles.map((item, index) => `
        <div class="article-item">
            <a href="archived_article_${index + 1}.html">${item.titulo || 'Sem título'}</a>
        </div>
        `).join('')}
        ` : `
        <div class="empty">
            <p>Nenhum artigo arquivado encontrado</p>
        </div>
        `}
        
        <div class="footer">Fonte: Open Finance Arquivado | ${new Date().toLocaleString('pt-BR')}</div>
    </div>
</body>
</html>`;

            fs.writeFileSync('files/archived_index.html', html, 'utf8');
        } catch (error) {
            console.error('Erro ao salvar index de artigos arquivados:', error.message);
        }
    }

    // Salvar dados BCB em HTML
    saveBCBDataToHTML() {
        if (this.csvData.length === 0) {
            console.log('Nenhum dado do BCB para salvar');
            return;
        }

        try {
            const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dados do BCB - Normativos</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; background: #f5f5f5; padding: 20px; }
        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        h1 { color: #333; margin-bottom: 10px; font-size: 28px; }
        .meta { color: #666; font-size: 14px; margin-bottom: 20px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        th { background: #2c3e50; color: white; padding: 12px; text-align: left; font-weight: bold; }
        td { padding: 12px; border-bottom: 1px solid #ddd; }
        tr:hover { background: #f9f9f9; }
        a { color: #0066cc; text-decoration: none; }
        a:hover { text-decoration: underline; }
        .footer { text-align: center; color: #999; font-size: 12px; margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd; }
    </style>
</head>
<body>
    <div class="container">
        <h1>📋 Dados do BCB - Normativos</h1>
        <div class="meta">Total de registros: ${this.csvData.length} | Gerado em: ${new Date().toLocaleString('pt-BR')}</div>
        <table>
            <thead>
                <tr>
                    <th>Tipo</th>
                    <th>Título</th>
                    <th>Número</th>
                    <th>Data</th>
                    <th>Ementa</th>
                    <th>Situação</th>
                    <th>URL</th>
                    <th>Data Coleta</th>
                </tr>
            </thead>
            <tbody>
                ${this.csvData.map(item => `
                <tr>
                    <td>${item.tipo || '-'}</td>
                    <td>${item.titulo || '-'}</td>
                    <td>${item.numero || '-'}</td>
                    <td>${item.data || '-'}</td>
                    <td>${item.ementa || '-'}</td>
                    <td>${item.situacao || '-'}</td>
                    <td><a href="${item.url}" target="_blank">Ver</a></td>
                    <td>${new Date(item.data_coleta).toLocaleString('pt-BR')}</td>
                </tr>
                `).join('')}
            </tbody>
        </table>
        <div class="footer">Fonte: BCB API | ${new Date().toLocaleString('pt-BR')}</div>
    </div>
</body>
</html>`;

            fs.writeFileSync('files/bcb_normativos.html', html, 'utf8');
            console.log(`Dados do BCB salvos em 'files/bcb_normativos.html' - ${this.csvData.length} registros`);
        } catch (error) {
            console.error('Erro ao salvar HTML do BCB:', error.message);
        }
    }

    sanitizeFileName(value) {
        return String(value || 'sem-numero')
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-zA-Z0-9._-]+/g, '_')
            .replace(/^\.+|\.+$/g, '')
            .slice(0, 120) || 'sem-numero';
    }

    extractInformeNumber(title, html = '') {
        const text = `${title || ''} ${html.slice(0, 5000)}`;
        const match = text.match(/infor(?:ma|me)\s*(?:n[º°o.]?\s*)?#?\s*(\d+)/i);
        return match ? match[1] : null;
    }

    // Salva normativos individualmente e também o catálogo completo em JSON.
    async saveNormatives() {
        const outputDir = path.join(__dirname, '../files/regulatory');
        fs.mkdirSync(outputDir, { recursive: true });
        const unique = new Map();

        for (const item of this.csvData) {
            const key = item.numero ? `${item.tipo}-${item.numero}` : item.url;
            if (!unique.has(key)) unique.set(key, item);
        }

        const items = [...unique.values()].filter(item => this.isInScope(item));
        const catalog = await this.runConcurrent(items, async item => {
            const baseName = this.sanitizeFileName(`${item.tipo}_${item.numero || 'sem_numero'}`);
            const metadataPath = path.join(outputDir, `${baseName}.json`);
            const record = { ...item, arquivo: null };

            if (item.url) {
                try {
                    const content = await this.makeRequest(item.url, true);
                    const extension = /\.pdf(?:[?#]|$)/i.test(item.url) ? 'pdf' : 'html';
                    const documentPath = path.join(outputDir, `${baseName}.${extension}`);
                    fs.writeFileSync(documentPath, content);
                    record.arquivo = path.basename(documentPath);
                    console.log(`  ✓ Normativo ${item.numero || '(sem número)'} salvo`);
                } catch (error) {
                    record.erro_download = error.message;
                    console.error(`  ✗ Não foi possível baixar ${item.url}: ${error.message}`);
                }
            }

            fs.writeFileSync(metadataPath, JSON.stringify(record, null, 2), 'utf8');
            return record;
        }, this.downloadConcurrency);

        fs.writeFileSync(
            path.join(outputDir, 'index.json'),
            JSON.stringify(catalog, null, 2),
            'utf8'
        );
        console.log(`Normativos organizados em files/normativos: ${catalog.length}`);
    }

    // Salva cada informe como files/informes/informe_<número>.html, sem duplicatas.
    async saveInformes() {
        const outputDir = path.join(__dirname, '../files/reports');
        fs.mkdirSync(outputDir, { recursive: true });
        const unique = new Map();
        const items = [
            ...this.archivedArticles,
            ...this.feedData.map(item => ({
                ...item,
                html_completo: item.descricao,
            })),
        ];

        for (const item of items) {
            const html = item.html_completo || item.descricao || '';
            const title = item.titulo || cheerio.load(html)('title').text().trim();
            const number = this.extractInformeNumber(title, html);
            const key = number ? `numero-${number}` : `url-${item.link}`;
            if (!unique.has(key) && html && this.isInScope({ ...item, titulo: title, texto: html })) {
                unique.set(key, { ...item, titulo: title, numero: number, html_completo: html });
            }
        }

        const catalog = [];
        for (const item of unique.values()) {
            const suffix = item.numero || this.sanitizeFileName(item.titulo).slice(0, 60);
            const fileName = `informe_${this.sanitizeFileName(suffix)}.html`;
            fs.writeFileSync(path.join(outputDir, fileName), item.html_completo, 'utf8');
            catalog.push({
                numero: item.numero,
                titulo: item.titulo,
                link: item.link || '',
                arquivo: fileName,
                data_publicacao: item.data_publicacao || '',
            });
        }

        fs.writeFileSync(path.join(outputDir, 'index.json'), JSON.stringify(catalog, null, 2), 'utf8');
        console.log(`Informes organizados em files/informes: ${catalog.length}`);
    }

    // Salvar dados do feed em HTML (um arquivo por artigo)
    saveFeedDataToHTML() {
        if (this.feedData.length === 0) {
            console.log('Nenhum dado do feed para salvar');
            return;
        }

        try {
            let savedCount = 0;

            this.feedData.forEach((item, index) => {
                // Salvar o HTML do feed direto
                fs.writeFileSync(`files/feed_article_${index + 1}.html`, item.descricao, 'utf8');
                savedCount++;
            });


            console.log(`Dados do Open Finance salvos em 'files/' - ${savedCount} arquivos criados`);
        } catch (error) {
            console.error('Erro ao salvar HTML do Open Finance:', error.message);
        }
    }


    // Criar arquivo de índice para informes
    createInformesIndexHTML() {
        try {
            const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Open Finance - Repositório de Informes</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; background: #f5f5f5; padding: 20px; }
        .container { max-width: 1000px; margin: 0 auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        h1 { color: #333; margin-bottom: 10px; font-size: 28px; }
        .meta { color: #666; font-size: 14px; margin-bottom: 20px; }
        .nav-links { margin-bottom: 20px; }
        .nav-links a { display: inline-block; margin-right: 15px; color: #0066cc; text-decoration: none; }
        .nav-links a:hover { text-decoration: underline; }
        .informe-item { margin-bottom: 15px; padding: 15px; border-left: 4px solid #27ae60; background: #f9f9f9; border-radius: 4px; transition: background 0.3s; }
        .informe-item:hover { background: #f0f0f0; }
        .informe-item a { display: block; color: #27ae60; text-decoration: none; font-weight: bold; font-size: 16px; margin-bottom: 8px; }
        .informe-item a:hover { text-decoration: underline; }
        .informe-meta { font-size: 12px; color: #999; margin-bottom: 8px; }
        .informe-desc { color: #666; font-size: 13px; line-height: 1.5; }
        .empty { text-align: center; padding: 40px; color: #999; }
        .footer { text-align: center; color: #999; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; }
    </style>
</head>
<body>
    <div class="container">
        <h1>📑 Open Finance - Repositório de Informes</h1>
        <div class="meta">Total de informes: ${this.informesData.length} | Gerado em: ${new Date().toLocaleString('pt-BR')}</div>
        
        ${this.informesData.length > 0 ? `
        ${this.informesData.map((item, index) => `
        <div class="informe-item">
            <a href="informe_${index + 1}.json" target="_blank">${item.titulo || 'Sem título'}</a>
            <div class="informe-meta">
                📅 ${item.data_publicacao || 'Data desconhecida'} | 
                🔗 <a href="${item.link}" target="_blank" style="color: #27ae60;">Ver Original</a>
            </div>
            <div class="informe-desc">${item.descricao || 'Sem descrição'}</div>
        </div>
        `).join('')}
        ` : `
        <div class="empty">
            <p>Nenhum informe encontrado</p>
        </div>
        `}
        
        <div class="footer">Fonte: Open Finance - Repositório de Informes | ${new Date().toLocaleString('pt-BR')}</div>
    </div>
</body>
</html>`;

            fs.writeFileSync('files/informes_index.html', html, 'utf8');
        } catch (error) {
            console.error('Erro ao salvar index de informes:', error.message);
        }
    }

    // Executar coleta completa
    async runComplete() {
        console.log('Iniciando coleta de dados...\n');

        // Buscar dados do BCB para todos os tipos
        // await this.runConcurrent(
        //     this.normativeTypes,
        //     async normativeType => {
        //         console.log(`\n=== Processando: ${normativeType} ===`);
        //         await this.fetchAllPagesForType(normativeType);
        //     },
        //     this.normativeTypeConcurrency
        // );

        // Buscar dados do Open Finance
        console.log('\n=== Processando Open Finance Feed ===');
        await this.fetchOpenFinanceFeed();

        // Buscar dados dos Informes do Open Finance
        console.log('\n=== Processando Informes do Open Finance ===');
        await this.fetchOpenFinanceInformes();

        // Buscar artigos arquivados
        console.log('\n=== Processando Artigos Arquivados ===');
        await this.fetchArchivedArticles();

        // Salvar em pastas organizadas, sem o HTML agregado que escondia os documentos.
        console.log('\n=== Salvando normativos e informes ===');
        await this.saveNormatives();
        await this.saveInformes();

    }
}

// Executar o script
async function main() {
    const scraper = new BCBDataScraper();

    try {
        await scraper.runComplete();
        console.log('\nScript finalizado com sucesso!');
    } catch (error) {
        console.error('Erro durante execução:', error.message);
        process.exit(1);
    }
}

// Verificar se o script está sendo executado diretamente
if (require.main === module) {
    main();
}

module.exports = BCBDataScraper;