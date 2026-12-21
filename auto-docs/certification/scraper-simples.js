#!/usr/bin/env node

/**
 * GitLab Scraper Simples - Sem dependências de Gitbeaker complexas
 * Usa apenas fetch nativo + REST API do GitLab
 * 
 * Vantagens:
 * - Sem problemas de versão de API
 * - Simples e direto
 * - Fácil de debugar
 * 
 * Uso:
 * export GITLAB_TOKEN=glpat-xxxx
 * DEBUG=1 node scraper-simples.js work-items
 * DEBUG=1 node scraper-simples.js wikis
 */

const API_BASE = 'https://gitlab.com/api/v4';
// const PROJECT_PATH = 'raidiam-conformance/open-finance/certification';
const PROJECT_PATH = '26426113';
const OUTPUT_WORK_ITEMS = './data-simple/work-items';
const OUTPUT_WIKIS = './data-simple/wikis';

const token = process.env.GITLAB_TOKEN;
const mode = process.argv[2] || 'work-items'; // work-items ou wikis
const DEBUG = !!process.env.DEBUG;

if (!token) {
  console.error('❌ GITLAB_TOKEN não configurado');
  console.error('Configure com: export GITLAB_TOKEN=glpat-xxxx');
  process.exit(1);
}

// Logger
const log = {
  info: (msg) => console.log(`ℹ️  ${msg}`),
  success: (msg) => console.log(`✓  ${msg}`),
  error: (msg) => console.log(`❌ ${msg}`),
  debug: (msg) => DEBUG && console.log(`🔍 ${msg}`),
};

// Utils
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const encodeProject = (path) => encodeURIComponent(path);

const sanitizeFileName = (name) => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 100);
};

const REQUEST_TIMEOUT = 30000; // 30 segundos
const MAX_RETRIES = 6;         // tentativas em 429 / 5xx / timeout / falha de rede

// Backoff exponencial com jitter; usa Retry-After quando o servidor informar.
const backoffDelay = (attempt, retryAfterSec = 0) => {
  if (retryAfterSec > 0) {
    return retryAfterSec * 1000;
  }

  const base = Math.min(
    30000,
    1000 * 2 ** attempt
  );

  return base + Math.random() * base;
};

/**
 * fetch com retry automático para 429 (rate limit), 5xx, timeout e falhas de
 * rede. Sem isso, respostas 429 eram descartadas silenciosamente e arquivos
 * nunca eram baixados.
 */
async function fetchWithRetry(url, options = {}, { expectJson = false, retries = MAX_RETRIES, label = '' } = {}) {
  const tag = label ? ` (${label})` : '';

  for (let attempt = 0; ; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

    try {
      const response = await fetch(url, { ...options, signal: controller.signal });
      clearTimeout(timeoutId);

      if ((response.status === 429 || response.status >= 500) && attempt < retries) {
        const retryAfter = parseInt(response.headers.get('retry-after'), 10);
        const delay = backoffDelay(attempt, Number.isFinite(retryAfter) ? retryAfter : 0);
        log.info(`HTTP ${response.status}${tag} — retry ${attempt + 1}/${retries} em ${(delay / 1000).toFixed(1)}s`);
        await sleep(delay);
        continue;
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return expectJson ? await response.json() : response;
    } catch (error) {
      clearTimeout(timeoutId);

      // Erros HTTP já esgotaram os retries acima; aqui só rede/timeout/JSON.
      const isHttpStatus = /^HTTP \d/.test(error.message);
      const retryable = !isHttpStatus && (
        error.name === 'AbortError' ||
        error.name === 'TypeError' ||
        /fetch failed|JSON|SyntaxError|terminated/i.test(error.message)
      );

      if (retryable && attempt < retries) {
        const delay = backoffDelay(attempt);
        log.info(`Falha de rede/timeout${tag}: ${error.message} — retry ${attempt + 1}/${retries} em ${(delay / 1000).toFixed(1)}s`);
        await sleep(delay);
        continue;
      }

      throw error;
    }
  }
}

const fetchGitLab = async (endpoint) => {
  const url = `${API_BASE}${endpoint}`;

  log.info(`Fetching: ${url}`);

  const data = await fetchWithRetry(url, {
    headers: {
      'PRIVATE-TOKEN': token,
      'Content-Type': 'application/json',
    },
  }, { expectJson: true, label: endpoint });

  log.info(`Response: ${JSON.stringify(data).substring(0, 100)}`);
  return data;
};

// Scraper de Work Items
async function scrapeWorkItems() {
  log.info('🔍 Buscando work items com detalhes completos...');

  try {
    const fs = await import('fs/promises');
    const path = await import('path');

    await fs.mkdir(OUTPUT_WORK_ITEMS, { recursive: true });

    const detailsDir = path.join(OUTPUT_WORK_ITEMS, 'details');
    await fs.mkdir(detailsDir, { recursive: true });

    const projectId = encodeProject(PROJECT_PATH);
    let page = 1;
    let allIssues = [];
    let hasMore = true;

    // Passo 1: Paginação para buscar todos os items
    log.debug('Etapa 1: Obtendo lista de todas as issues...');
    while (hasMore) {
      const endpoint = `/projects/${projectId}/issues?state=all&per_page=100&page=${page}`;

      log.debug(`Fetching page ${page}...`);

      try {
        const issues = await fetchGitLab(endpoint);

        if (!issues || issues.length === 0) {
          hasMore = false;
          break;
        }

        allIssues = allIssues.concat(issues);
        log.success(`Página ${page}: ${issues.length} items (total: ${allIssues.length})`);
        page++;

        // Delay entre requisições
        await sleep(300);
      } catch (error) {
        if (error.message.includes('404')) {
          hasMore = false;
          break;
        }
        throw error;
      }
    }

    log.success(`${allIssues.length} work items encontrados`);

    if (allIssues.length === 0) {
      log.info('Nenhum item encontrado');
      return;
    }

    // Passo 2: Para cada issue, buscar detalhes completos + notas (10-20 em paralelo)
    log.debug('Etapa 2: Baixando detalhes e notas de cada issue (paralelo 10-20)...');
    let successCount = 0;
    const CONCURRENCY = 15; // 10-20 requisições em paralelo

    for (let i = 0; i < allIssues.length; i += CONCURRENCY) {
      const batch = allIssues.slice(i, i + CONCURRENCY);
      log.debug(`Processando lote [${i + 1}-${Math.min(i + CONCURRENCY, allIssues.length)}/${allIssues.length}]`);

      // Processar batch em paralelo
      const promises = batch.map(async (issue) => {
        try {
          // Buscar detalhes completos
          const detailsEndpoint = `/projects/${projectId}/issues/${issue.iid}`;
          const details = await fetchGitLab(detailsEndpoint);

          // Buscar notas/comentários
          let notes = [];
          try {
            const notesEndpoint = `/projects/${projectId}/issues/${issue.iid}/notes?per_page=100`;
            notes = await fetchGitLab(notesEndpoint);
          } catch (e) {
            log.debug(`Sem notas para issue #${issue.iid}`);
            notes = [];
          }

          // Gerar markdown com detalhes + notas
          const md = generateDetailedIssueMarkdown(details, notes);

          // Salvar com nome: {id}.md
          const fileName = `${issue.iid}.md`;
          await fs.writeFile(
            path.join(detailsDir, fileName),
            md,
            'utf-8'
          );

          log.success(`Issue #${issue.iid} salva`);
          return true;
        } catch (error) {
          log.debug(`Erro ao processar issue #${issue.iid}: ${error.message}`);
          return false;
        }
      });

      const results = await Promise.all(promises);
      successCount += results.filter(r => r).length;

      // Delay entre batches
      await sleep(500);
    }

    log.success(`Detalhes de ${successCount} issues salvos em: details/`);

    // Passo 3: Agrupar por status para resumo
    const byStatus = {};
    allIssues.forEach(issue => {
      const status = issue.state;
      if (!byStatus[status]) byStatus[status] = [];
      byStatus[status].push(issue);
    });

    log.debug(`Agrupados: ${Object.keys(byStatus).join(', ')}`);

    // Salvar cada status
    for (const [status, items] of Object.entries(byStatus)) {
      const md = generateWorkItemMarkdown(status, items);
      const filePath = path.join(OUTPUT_WORK_ITEMS, `${status}.md`);

      await fs.writeFile(filePath, md, 'utf-8');
      log.success(`${status}: ${items.length} items salvos`);
    }

    // Gerar índice
    const indexMd = generateWorkItemIndex(byStatus);
    await fs.writeFile(
      path.join(OUTPUT_WORK_ITEMS, 'README.md'),
      indexMd,
      'utf-8'
    );
    log.success('Índice gerado');

  } catch (error) {
    log.error(`Erro: ${error.message}`);
    process.exit(1);
  }
}

// Scraper de Wikis com Attachments
async function scrapeWikis() {
  log.info('🔍 Buscando todas as wikis via API...');

  try {
    const fs = await import('fs/promises');
    const path = await import('path');

    await fs.mkdir(OUTPUT_WIKIS, { recursive: true });
    const attachmentsDir = path.join(OUTPUT_WIKIS, '_attachments');
    await fs.mkdir(attachmentsDir, { recursive: true });

    const projectId = encodeProject(PROJECT_PATH);
    let wikis = [];
    let allWikiSlugs = [];

    // Passo 1: Obter lista de wikis da home (extração via regex)
    // A API /wikis lista metadados mas com limites. Usar home como fallback.
    log.debug(`Obtendo lista de wikis...`);

    // Primeiro, tenta obter a página home para extrair slugs via regex
    let wikiSlugsFromHome = new Set();
    try {
      const homePage = await fetchGitLab(`/projects/${projectId}/wikis/home`);
      if (homePage && homePage.content) {
        // Regex para encontrar links de wiki: [text](wikis/slug) ou [-wiki-link-](slug)
        const slugPattern = /(?:\[-([^\]]+)-\]|\/wikis\/([^)\s]+))/g;
        let match;
        while ((match = slugPattern.exec(homePage.content)) !== null) {
          const slug = match[1] || match[2];
          if (slug && slug !== 'home') {
            wikiSlugsFromHome.add(slug);
            log.debug(`  • Wiki encontrada na home: ${slug}`);
          }
        }
      }
    } catch (e) {
      log.debug('Home page não encontrada, usando API');
    }

    // Segundo, tenta obter lista via API /wikis
    let page = 1;
    let hasMore = true;

    while (hasMore && page <= 10) { // Limite 10 páginas (1000 wikis max)
      try {
        const endpoint = `/projects/${projectId}/wikis?per_page=100&page=${page}`;
        log.debug(`Buscando página ${page} da API /wikis...`);

        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 15000);

        const url = `${API_BASE}${endpoint}`;
        const response = await fetch(url, {
          signal: controller.signal,
          headers: {
            'PRIVATE-TOKEN': token,
            'Content-Type': 'application/json',
          }
        });

        clearTimeout(timeout);

        if (response.ok) {
          const wikiList = await response.json();

          if (!Array.isArray(wikiList) || wikiList.length === 0) {
            hasMore = false;
            log.debug(`Fim da paginação na página ${page}`);
          } else {
            wikiList.forEach(wiki => {
              if (wiki.slug) {
                allWikiSlugs.push(wiki.slug);
                log.debug(`  • API: ${wiki.slug}`);
              }
            });

            if (wikiList.length < 100) {
              hasMore = false;
            } else {
              page++;
            }

            await sleep(300);
          }
        } else if (response.status === 404) {
          hasMore = false;
          log.debug(`Fim da API na página ${page} (404)`);
        } else {
          hasMore = false;
          log.debug(`API retornou ${response.status}, parando paginação`);
        }
      } catch (error) {
        if (error.name === 'AbortError') {
          log.debug(`Timeout na página ${page}, tentando próxima`);
          page++;
        } else {
          hasMore = false;
          log.debug(`Erro na paginação: ${error.message}`);
        }
      }
    }

    // Combinar listas (remover duplicatas)
    const uniqueSlugs = new Set([...wikiSlugsFromHome, ...allWikiSlugs]);
    const slugArray = Array.from(uniqueSlugs).sort();

    log.success(`${slugArray.length} wikis para baixar (${wikiSlugsFromHome.size} da home + ${allWikiSlugs.length} da API)`);

    // Passo 2: Buscar conteúdo completo de cada wiki (sem paralelização por enquanto)
    const attachmentFailures = [];
    for (let i = 0; i < slugArray.length; i++) {
      const slug = slugArray[i];
      try {
        log.debug(`[${i + 1}/${slugArray.length}] Buscando: ${slug}`);
        const wiki = await fetchGitLab(`/projects/${projectId}/wikis/${encodeURIComponent(slug)}`);

        // Salvar imediatamente após buscar
        const md = generateWikiMarkdown(wiki);
        const fileName = `${sanitizeFileName(wiki.slug || wiki.title)}.md`;
        const filePath = path.join(OUTPUT_WIKIS, fileName);

        await fs.writeFile(filePath, md, 'utf-8');
        log.success(`Wiki salva: ${slug}`);

        // Download de attachments
        const wikiFailures = await downloadWikiAttachments(wiki, attachmentsDir);
        attachmentFailures.push(...wikiFailures);

        wikis.push(wiki);
        await sleep(200); // Pequeno delay entre wikis
      } catch (error) {
        if (error.message.includes('404')) {
          log.debug(`Wiki não encontrada: ${slug}`);
        } else {
          log.error(`Erro ao obter wiki ${slug}: ${error.message}`);
        }
      }
    }

    // Relatório de falhas: torna visível o que não foi baixado. A re-execução
    // baixa apenas os arquivos ausentes (dedup por arquivo já existente).
    const missingReport = path.join(attachmentsDir, '_MISSING.txt');
    if (attachmentFailures.length > 0) {
      const report = attachmentFailures
        .map(f => `${f.wiki}\t${f.fileName}\t${f.url}\t${f.error}`)
        .join('\n') + '\n';
      await fs.writeFile(missingReport, report, 'utf-8');
      log.error(`${attachmentFailures.length} attachment(s) não baixado(s) — detalhes em ${missingReport}. Re-execute para tentar novamente.`);
    } else {
      log.success('Todos os attachments referenciados foram baixados');
      try { await fs.unlink(missingReport); } catch (e) { /* não existia */ }
    }

    // Passo 4: Gerar índice
    log.debug('Gerando índice...');
    const indexMd = generateWikiIndex(wikis);
    await fs.writeFile(
      path.join(OUTPUT_WIKIS, 'README.md'),
      indexMd,
      'utf-8'
    );
    log.success('Índice gerado');

  } catch (error) {
    log.error(`Erro: ${error.message}`);
    process.exit(1);
  }
}

// Generators
function generateWorkItemMarkdown(status, items) {
  let md = `# 📋 Work Items - ${status}\n\n`;
  md += `**Status:** ${status}\n`;
  md += `**Total:** ${items.length}\n`;
  md += `**Gerado em:** ${new Date().toLocaleString('pt-BR')}\n\n`;
  md += `---\n\n`;

  items.forEach(item => {
    md += `## #${item.iid} - ${item.title}\n\n`;
    md += `- **Status:** ${item.state}\n`;
    md += `- **Autor:** ${item.author?.name || 'Unknown'}\n`;
    md += `- **Criado em:** ${new Date(item.created_at).toLocaleDateString('pt-BR')}\n`;
    if (item.labels?.length > 0) {
      md += `- **Labels:** ${item.labels.join(', ')}\n`;
    }
    md += `- **Detalhes:** [Ver arquivo completo](./details/${item.iid}.md)\n\n`;
  });

  return md;
}

function generateWorkItemIndex(byStatus) {
  let md = `# 📊 Índice de Work Items\n\n`;
  md += `**Gerado em:** ${new Date().toLocaleString('pt-BR')}\n\n`;

  let total = 0;
  for (const [status, items] of Object.entries(byStatus)) {
    total += items.length;
    md += `- **[${status}](./${status}.md)** - ${items.length} items\n`;
  }

  md += `\n**Total:** ${total} items\n`;
  return md;
}

// Gera markdown detalhado para uma issue individual com notas
function generateDetailedIssueMarkdown(details, notes) {
  let md = `# Issue #${details.iid}: ${details.title}\n\n`;

  // Metadados da issue
  md += `## 📋 Detalhes\n\n`;
  md += `- **ID**: #${details.iid}\n`;
  md += `- **Status**: ${details.state}\n`;
  md += `- **Autor**: ${details.author?.name || 'Unknown'} (@${details.author?.username || ''})\n`;
  md += `- **Criado em**: ${new Date(details.created_at).toLocaleString('pt-BR')}\n`;
  md += `- **Atualizado em**: ${new Date(details.updated_at).toLocaleString('pt-BR')}\n`;

  if (details.closed_by) {
    md += `- **Fechado por**: ${details.closed_by?.name || 'Unknown'}\n`;
  }

  if (details.closed_at) {
    md += `- **Fechado em**: ${new Date(details.closed_at).toLocaleString('pt-BR')}\n`;
  }

  if (details.labels && details.labels.length > 0) {
    md += `- **Labels**: ${details.labels.join(', ')}\n`;
  }

  if (details.assignees && details.assignees.length > 0) {
    md += `- **Atribuído a**: ${details.assignees.map(a => a.name).join(', ')}\n`;
  }

  if (details.milestone) {
    md += `- **Milestone**: ${details.milestone.title}\n`;
  }

  md += `- **Link**: [Abrir no GitLab](${details.web_url})\n\n`;

  // Descrição
  md += `## 📝 Descrição\n\n`;
  if (details.description) {
    md += details.description + '\n\n';
  } else {
    md += '*Sem descrição*\n\n';
  }

  // Notas/Comentários
  if (notes && notes.length > 0) {
    md += `## 💬 Notas e Comentários (${notes.length})\n\n`;

    notes.forEach((note, idx) => {
      md += `### Comentário ${idx + 1}\n`;
      md += `**Autor**: ${note.author?.name || 'Unknown'} (@${note.author?.username || ''})\n`;
      md += `**Criado em**: ${new Date(note.created_at).toLocaleString('pt-BR')}\n`;

      if (note.updated_at !== note.created_at) {
        md += `**Atualizado em**: ${new Date(note.updated_at).toLocaleString('pt-BR')}\n`;
      }

      md += `\n${note.body}\n\n`;
      md += `---\n\n`;
    });
  }

  // Metadados adicionais
  md += `## 📊 Metadados\n\n`;
  md += `| Campo | Valor |\n`;
  md += `|-------|-------|\n`;
  md += `| ID Único | ${details.id} |\n`;
  md += `| Projeto | ${details.project_id} |\n`;
  md += `| Upvotes | ${details.upvotes || 0} |\n`;
  md += `| Downvotes | ${details.downvotes || 0} |\n`;
  md += `| Comentários | ${details.user_notes_count || notes.length || 0} |\n`;

  md += `\n*Gerado em ${new Date().toLocaleString('pt-BR')}*\n`;

  return md;
}

function generateWikiMarkdown(wiki) {
  let md = `# ${wiki.title}\n\n`;

  // URL com fallback
  const wikiUrl = wiki.web_url || `https://gitlab.com/raidiam-conformance/open-finance/certification/-/wikis/${wiki.slug}`;
  md += `**URL:** [${wikiUrl}](${wikiUrl})\n`;

  // Datas
  if (wiki.created_at) {
    try {
      const createdDate = new Date(wiki.created_at).toLocaleDateString('pt-BR');
      md += `**Criado:** ${createdDate}\n`;
    } catch (e) {
      log.debug('Erro ao parsear created_at');
    }
  }

  if (wiki.updated_at) {
    try {
      const updatedDate = new Date(wiki.updated_at).toLocaleDateString('pt-BR');
      md += `**Atualizado:** ${updatedDate}\n`;
    } catch (e) {
      log.debug('Erro ao parsear updated_at');
    }
  }

  md += `**Slug:** \`${wiki.slug}\`\n\n`;
  md += `---\n\n`;

  // Conteúdo com fallback
  if (wiki.content) {
    md += wiki.content;
  } else {
    md += '*Conteúdo vazio ou não disponível*';
  }

  md += `\n\n---\n\n`;
  md += `*Conteúdo baixado em ${new Date().toLocaleString('pt-BR')}*\n`;
  return md;
}

function generateWikiIndex(wikis) {
  let md = `# 📚 Índice de Wikis\n\n`;
  md += `**Total:** ${wikis.length} wikis\n`;
  md += `**Gerado em:** ${new Date().toLocaleString('pt-BR')}\n\n`;

  wikis.forEach(wiki => {
    md += `- **[${wiki.title}](./${wiki.slug}.md)**\n`;
  });

  return md;
}

// Download de attachments das wikis (incluindo uploads/*)
async function downloadWikiAttachments(wiki, attachmentsDir) {
  const fs = await import('fs/promises');
  const path = await import('path');
  const failures = [];

  try {
    // Validar conteúdo
    if (!wiki || !wiki.content || typeof wiki.content !== 'string') {
      return failures;
    }

    const urls = new Map(); // URL -> fileName

    // Padrão 1: Links markdown [text](uploads/...)
    const markdownLinkPattern = /\[([^\]]+)\]\(uploads\/([^)]+)\)/g;
    let match;
    while ((match = markdownLinkPattern.exec(wiki.content)) !== null) {
      const relPath = match[2];
      const fullUrl = `https://gitlab.com/raidiam-conformance/open-finance/certification/-/wikis/uploads/${relPath}`;
      urls.set(fullUrl, match[1]); // Usar o texto como nome da source
      log.debug(`Link markdown encontrado: uploads/${relPath}`);
    }

    // Padrão 2: URLs HTTP diretas com http
    const httpPattern = /https?:\/\/[^\s)]+\/uploads\/[a-zA-Z0-9_\-/\.]+/g;
    let httpMatch;
    while ((httpMatch = httpPattern.exec(wiki.content)) !== null) {
      urls.set(httpMatch[0], null);
      log.debug(`URL HTTP encontrada: ${httpMatch[0]}`);
    }

    // Padrão 3: Imagens markdown ![alt](uploads/...) - com ou sem atributos {width=...}
    const imagePattern = /!\[([^\]]*)\]\(uploads\/([^)]+)\)(?:\{[^}]*\})?/g;
    let imgMatch;
    while ((imgMatch = imagePattern.exec(wiki.content)) !== null) {
      const relPath = imgMatch[2];
      const fullUrl = `https://gitlab.com/raidiam-conformance/open-finance/certification/-/wikis/uploads/${relPath}`;
      urls.set(fullUrl, imgMatch[1] || null); // Usar o alt text se disponível
      log.debug(`Imagem encontrada: uploads/${relPath}`);
    }

    log.debug(`Total de URLs para baixar: ${urls.size}`);

    // Uma mesma wiki pode referenciar vários arquivos com o mesmo nome (ex.:
    // dezenas de image.png). O nome de saída precisa ser único por URL: quando
    // o nome base se repete, o hash do upload entra no nome — caso contrário
    // arquivos distintos colapsam em um só e apenas o primeiro é salvo.
    const slugPrefix = sanitizeFileName(wiki.slug);
    const baseCount = new Map();
    for (const [url] of urls) {
      const base = url.split('?')[0].split('/').pop() || 'arquivo';
      baseCount.set(base, (baseCount.get(base) || 0) + 1);
    }

    const targetNameFor = (url) => {
      const parts = url.split('?')[0].split('/');
      const base = parts.pop() || 'arquivo';
      const hash = parts.pop() || '';
      return baseCount.get(base) > 1
        ? `${slugPrefix}_${hash.slice(0, 8)}_${base}`
        : `${slugPrefix}_${base}`;
    };

    // Remove o nome ambíguo anterior de bases que agora são desambiguadas por hash.
    for (const [base, count] of baseCount) {
      if (count > 1) {
        try { await fs.unlink(path.join(attachmentsDir, `${slugPrefix}_${base}`)); } catch (e) { /* não existia */ }
      }
    }

    // Download paralelo (máximo 2 concurrent)
    // Download paralelo.
    const urlArray = Array.from(urls.entries());
    const CONCURRENT_DOWNLOADS = 2;

    for (let i = 0; i < urlArray.length; i += CONCURRENT_DOWNLOADS) {
      const batch = urlArray.slice(i, i + CONCURRENT_DOWNLOADS);

      await Promise.all(
        batch.map(async ([url]) => {
          const fileName = targetNameFor(url);
          const filePath = path.join(attachmentsDir, fileName);
          const temporaryFilePath = `${filePath}.part`;

          /*
           * Se o arquivo final já existir e tiver conteúdo,
           * não faz uma nova chamada HTTP.
           */
          try {
            const fileStat = await fs.stat(filePath);

            if (fileStat.isFile() && fileStat.size > 0) {
              log.info(
                `Attachment já existe, ignorando: ${fileName} ` +
                `(${(fileStat.size / 1024).toFixed(2)} KB)`
              );

              return;
            }

            log.info(
              `Attachment vazio ou inválido, baixando novamente: ${fileName}`
            );

            await fs.unlink(filePath).catch(() => { });
          } catch (error) {
            if (error.code !== 'ENOENT') {
              log.error(
                `Erro ao verificar attachment ${fileName}: ${error.message}`
              );

              failures.push({
                wiki: wiki.slug,
                fileName,
                url,
                error: error.message
              });

              return;
            }

            log.debug(`Attachment ainda não existe: ${fileName}`);
          }

          /*
           * Remove download temporário deixado por uma execução anterior
           * que foi interrompida.
           */
          try {
            await fs.unlink(temporaryFilePath);
            log.debug(`Arquivo temporário antigo removido: ${temporaryFilePath}`);
          } catch (error) {
            if (error.code !== 'ENOENT') {
              log.debug(
                `Não foi possível remover temporário ${temporaryFilePath}: ` +
                error.message
              );
            }
          }

          log.debug(`Baixando attachment: ${fileName}`);
          log.debug(`URL: ${url}`);

          try {
            const response = await fetchWithRetry(
              url,
              {
                redirect: 'follow',
                headers: {
                  'PRIVATE-TOKEN': token
                }
              },
              {
                label: fileName
              }
            );

            const buffer = Buffer.from(await response.arrayBuffer());

            if (buffer.length === 0) {
              throw new Error('O servidor retornou um arquivo vazio');
            }

            /*
             * Primeiro salva como .part.
             * O arquivo final só passa a existir após o download completo.
             */
            await fs.writeFile(temporaryFilePath, buffer);

            /*
             * Renomear no mesmo filesystem é uma operação atômica.
             */
            await fs.rename(temporaryFilePath, filePath);

            log.success(
              `Attachment salvo: ${fileName} ` +
              `(${(buffer.length / 1024).toFixed(2)} KB)`
            );
          } catch (error) {
            /*
             * Evita deixar arquivo parcial que possa ser confundido
             * com um download concluído na próxima execução.
             */
            try {
              await fs.unlink(temporaryFilePath);
            } catch (unlinkError) {
              if (unlinkError.code !== 'ENOENT') {
                log.debug(
                  `Erro ao remover arquivo temporário ${temporaryFilePath}: ` +
                  unlinkError.message
                );
              }
            }

            failures.push({
              wiki: wiki.slug,
              fileName,
              url,
              error: error.message
            });

            log.error(
              `Falha ao baixar ${fileName} ` +
              `(wiki ${wiki.slug}): ${error.message}`
            );
          }
        })
      );

      // Espaça os lotes para reduzir o risco de HTTP 429.
      await sleep(1000);
    }
  } catch (error) {
    log.debug(`Erro ao processar attachments: ${error.message}`);
  }

  return failures;
}

// Main
async function main() {
  console.log('🚀 GitLab Scraper Simples\n');
  log.info(`Modo: ${mode}`);
  log.info(`Token: ${token.substring(0, 10)}...`);
  if (process.env.DEBUG) {
    log.debug('Debug ativado');
  }
  console.log('');

  if (mode === 'work-items') {
    await scrapeWorkItems();
  } else if (mode === 'wikis') {
    await scrapeWikis();
  } else {
    console.error(`❌ Modo desconhecido: ${mode}`);
    console.error('Use: work-items ou wikis');
    process.exit(1);
  }

  console.log('\n✅ Concluído!');
}

main().catch(e => {
  console.error('❌ Erro:', e);
  process.exit(1);
});
