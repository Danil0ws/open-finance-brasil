// remap-links.js
// Script para remapear links externos para arquivos locais conforme mapeamento do run.js
const fs = require("fs").promises;
const path = require("path");

// Detectar pasta raiz do projeto
const SCRIPT_DIR = __dirname;
const PROJECT_ROOT = path.dirname(SCRIPT_DIR);

// Mapeamento de origem -> destino (relativo à raiz)
const fileMappings = [
  {
    source: path.join(PROJECT_ROOT, "swagger/docs"),
    destination: path.join(PROJECT_ROOT, "data/references/openapi"),
    description: "Swagger Docs",
  },
  {
    source: path.join(PROJECT_ROOT, "swagger/all-services-repo"),
    destination: path.join(PROJECT_ROOT, "data/references/openapi"),
    description: "Swagger All Services",
  },
  {
    source: path.join(PROJECT_ROOT, "bcb/markdown"),
    destination: path.join(PROJECT_ROOT, "data/references"),
    description: "Documentação BCB",
  },
  {
    source: path.join(PROJECT_ROOT, "add/openfinance_markdown"),
    destination: path.join(PROJECT_ROOT, "data/references/guides"),
    description: "Guias Open Finance",
  },
];

// Diretório de saída para relatórios
const OUTPUT_DIR = path.join(PROJECT_ROOT, "data/link-mapping");

// Padrões de URL específicos para mapeamento (caminhos relativos à raiz)
const URL_MAPPINGS = [
  // Swagger/OpenAPI
  {
    pattern: /https?:\/\/openbanking-brasil\.github\.io\/openapi\/swagger-apis\/([\w-]+)\/\?urls\.primaryName=([\d.]+)/gi,
    resolve: (match, api, version) => {
      return path.join(PROJECT_ROOT, `data/references/openapi/${api}-${version}.md`);
    },
  },
  {
    pattern: /https?:\/\/openbanking-brasil\.github\.io\/openapi\/swagger-apis\/([\w-]+)\/([\d.]+)\.yml/gi,
    resolve: (match, api, version) => {
      return path.join(PROJECT_ROOT, `data/references/openapi/${api}-${version}.md`);
    },
  },
  {
    pattern: /https?:\/\/openbanking-brasil\.github\.io\/openapi\/dictionary\/([\w-]+)\.csv/gi,
    resolve: (match, dictionary) => {
      return path.join(PROJECT_ROOT, `data/references/openapi/dictionary-${dictionary}.md`);
    },
  },
  // BCB
  {
    pattern: /https?:\/\/www\.bcb\.gov\.br\/estabilidadefinanceira\/exibenormativo\?tipo=([\w%]+)&numero=(\d+)/gi,
    resolve: (match, tipo, numero) => {
      const tipoClean = decodeURIComponent(tipo).replace(/\s+/g, "_");
      return path.join(PROJECT_ROOT, `data/references/${tipoClean}_${numero}.md`);
    },
  },
  // Open Finance Atlassian
  {
    pattern: /https?:\/\/openfinancebrasil\.atlassian\.net\/wiki\/spaces\/OF\/pages\/(\d+)\/([\w-]+)/gi,
    resolve: (match, pageId, pageTitle) => {
      return path.join(PROJECT_ROOT, `data/references/guides/${pageTitle}.md`);
    },
  },
  // GitHub Repositórios
  {
    pattern: /https?:\/\/github\.com\/OpenBanking-Brasil\/([\w-]+)\/blob\/([\w-]+)\/([\w-\/.]+)/gi,
    resolve: (match, repo, branch, file) => {
      return `data/references/openapi/${file.replace(/\//g, "-")}`;
    },
  },
  // Exemplos de API (manter como estão)
  {
    pattern: /https?:\/\/api\.(banco|edbank)\.com\.br\/[\w-\/]+/gi,
    resolve: () => null, // Não mapear - são exemplos
  },
  // RFCs e especificações (manter externos)
  {
    pattern: /https?:\/\/tools\.ietf\.org\/html\/rfc\d+/gi,
    resolve: () => null, // Manter externo - especificações técnicas
  },
  {
    pattern: /https?:\/\/openid\.net\/specs\/[\w-]+\.html/gi,
    resolve: () => null, // Manter externo - especificações técnicas
  },
  {
    pattern: /https?:\/\/datatracker\.ietf\.org\/doc\/html\/[\w-]+/gi,
    resolve: () => null, // Manter externo - especificações técnicas
  },
];

class LinkRemapper {
  constructor() {
    this.stats = {
      totalFiles: 0,
      totalLinks: 0,
      remapped: 0,
      unchanged: 0,
      errors: 0,
    };
    this.remappingLog = [];
  }

  /**
   * Tenta resolver uma URL para um caminho local
   */
  resolveToLocal(url) {
    if (!url || typeof url !== 'string') {
      return null;
    }
    
    for (const mapping of URL_MAPPINGS) {
      mapping.pattern.lastIndex = 0; // Reset regex
      const match = mapping.pattern.exec(url);
      
      if (match && match.length > 0) {
        try {
          const localPath = mapping.resolve(...match.slice(1));
          return localPath;
        } catch (resolveError) {
          console.error(`   ⚠️  Erro no resolve para URL ${url}: ${resolveError.message}`);
          return null;
        }
      }
    }
    
    return null;
  }

  /**
   * Processa um arquivo markdown e substitui links
   */
  async processFile(filePath) {
    try {
      let content = await fs.readFile(filePath, "utf-8");
      const relativePath = path.relative(process.cwd(), filePath);
      const fileName = path.basename(filePath);
      
      // Encontrar todos os links externos
      const linkRegex = /\[([^\]]*)\]\((https?:\/\/[^)]+)\)/gi;
      let match;
      const linksFound = [];
      const replacements = [];
      
      let matchCount = 0;
      while ((match = linkRegex.exec(content)) !== null) {
        matchCount++;
        
        // Safety check - se match é inválido, continuar para o próximo
        if (!match || match.length < 3) {
          continue;
        }
        
        const [fullMatch, text, url] = match;
        
        // Safety check - se text ou url são undefined
        if (text === undefined || url === undefined) {
          continue;
        }
        
        const localPath = this.resolveToLocal(url);
        
        linksFound.push({
          text,
          url,
          localPath,
          position: match.index,
        });
        
        // Se encontrou mapeamento local válido, substituir
        if (localPath && typeof localPath === 'string') {
          const newLink = `[${text}](${localPath})`;
          replacements.push({
            original: fullMatch,
            replacement: newLink,
            url,
            localPath,
          });
          
          this.stats.remapped++;
          this.remappingLog.push({
            file: relativePath,
            from: url,
            to: localPath,
          });
        } else {
          this.stats.unchanged++;
        }
      }
      
      // Aplicar substituições
      if (replacements.length > 0) {
        let newContent = content;
        replacements.forEach(({ original, replacement }) => {
          newContent = newContent.replace(original, replacement);
        });
        
        // Salvar arquivo modificado
        await fs.writeFile(filePath, newContent, "utf-8");
        console.log(`   ✓ ${fileName}: ${replacements.length} link(s) remapeado(s)`);
        
        return {
          file: relativePath,
          linksFound: linksFound.length,
          remapped: replacements.length,
          unchanged: linksFound.length - replacements.length,
        };
      }
      
      return {
        file: relativePath,
        linksFound: linksFound.length,
        remapped: 0,
        unchanged: linksFound.length,
      };
    } catch (error) {
      console.error(`   ✗ Erro em ${path.basename(filePath)}: ${error.message}`);
      this.stats.errors++;
      return null;
    }
  }

  /**
   * Escaneia diretório recursivamente
   */
  async scanDirectory(dirPath, basePath = "") {
    const fullDirPath = path.join(basePath, dirPath);
    
    try {
      await fs.access(fullDirPath);
    } catch {
      console.warn(`⚠️  Diretório não encontrado: ${fullDirPath}`);
      return;
    }
    
    const entries = await fs.readdir(fullDirPath, { withFileTypes: true });
    
    for (const entry of entries) {
      try {
        const entryPath = path.join(fullDirPath, entry.name);
        
        if (entry.isDirectory()) {
          await this.scanDirectory(entry.name, fullDirPath);
        } else if (entry.isFile() && path.extname(entry.name) === ".md") {
          const result = await this.processFile(entryPath);
          if (result) {
            this.stats.totalFiles++;
            this.stats.totalLinks += result.linksFound;
          }
        }
      } catch (error) {
        console.error(`   ⚠️  Erro em ${entry.name}: ${error.message}`);
        this.stats.errors++;
      }
    }
  }

  /**
   * Gera relatório de remapeamento
   */
  async generateReport() {
    const report = {
      generatedAt: new Date().toISOString(),
      statistics: this.stats,
      remappings: this.remappingLog,
    };
    
    const reportPath = path.join(OUTPUT_DIR, "remapping-report.json");
    await fs.writeFile(reportPath, JSON.stringify(report, null, 2));
    console.log(`\n📄 Relatório salvo em: ${reportPath}`);
    
    // Gerar versão Markdown
    const mdLines = [
      "# 🔄 Relatório de Remapeamento de Links",
      "",
      `**Gerado em:** ${new Date().toLocaleString("pt-BR")}`,
      "",
      "## 📊 Estatísticas",
      "",
      "| Métrica | Valor |",
      "|---------|-------|",
      `| Arquivos Processados | ${this.stats.totalFiles} |`,
      `| Links Encontrados | ${this.stats.totalLinks} |`,
      `| Links Remapeados | ${this.stats.remapped} |`,
      `| Links Inalterados | ${this.stats.unchanged} |`,
      `| Erros | ${this.stats.errors} |`,
      "",
      "## 🔄 Mapeamentos Realizados",
      "",
      "| Arquivo | URL Original | Novo Caminho |",
      "|---------|--------------|--------------|",
    ];
    
    this.remappingLog.slice(0, 100).forEach((log) => {
      mdLines.push(`| ${log.file} | ${log.from.substring(0, 50)}... | ${log.to} |`);
    });
    
    if (this.remappingLog.length > 100) {
      mdLines.push(`| ... | ... (${this.remappingLog.length - 100} mapeamentos adicionais) | ... |`);
    }
    
    const mdReportPath = path.join(OUTPUT_DIR, "remapping-report.md");
    await fs.writeFile(mdReportPath, mdLines.join("\n"));
    console.log(`📄 Relatório Markdown salvo em: ${mdReportPath}`);
  }

  /**
   * Executa o remapeamento
   */
  async run() {
    console.log("🔄 Iniciando remapeamento de links...\n");
    
    // Processar cada diretório fonte
    for (const mapping of fileMappings) {
      console.log(`📂 Processando: ${mapping.source} (${mapping.description})`);
      await this.scanDirectory(mapping.source);
    }
    
    console.log("\n✅ Remapeamento concluído!");
    console.log(`📊 Estatísticas:`);
    console.log(`   - Arquivos processados: ${this.stats.totalFiles}`);
    console.log(`   - Links encontrados: ${this.stats.totalLinks}`);
    console.log(`   - Links remapeados: ${this.stats.remapped}`);
    console.log(`   - Links inalterados: ${this.stats.unchanged}`);
    console.log(`   - Erros: ${this.stats.errors}`);
    
    // Gerar relatório
    await fs.mkdir(OUTPUT_DIR, { recursive: true });
    await this.generateReport();
    
    console.log("\n🎉 Processo finalizado!");
  }
}

// Executar
const remapper = new LinkRemapper();
remapper.run().catch((error) => {
  console.error("❌ Erro fatal:", error);
  process.exit(1);
});
