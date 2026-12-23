// update-links-from-mapping.js
// Script que usa o mapeamento JSON gerado para substituir links
const fs = require("fs").promises;
const path = require("path");
const { REFERENCES_DIR, normativoTarget, toLocalLink } = require("./local-link");

// Detectar pasta raiz do projeto
const SCRIPT_DIR = __dirname;
const PROJECT_ROOT = path.dirname(SCRIPT_DIR);

// Diretório de saída para relatórios
const OUTPUT_DIR = path.join(PROJECT_ROOT, "data/link-mapping");

class LinkUpdater {
  constructor() {
    this.stats = {
      filesProcessed: 0,
      linksUpdated: 0,
      linksUnchanged: 0,
      filesModified: 0,
    };
    this.changes = [];
  }

  /**
   * Converte URL para caminho local
   */
  urlToLocalPath(url, filePath) {
    // Padrões específicos de URL
    const patterns = [
      // Swagger API com versão
      {
        regex: /https?:\/\/openbanking-brasil\.github\.io\/(draft-)?openapi\/swagger-apis\/([\w-]+)\/\?urls\.primaryName=([\d.]+)/i,
        build: (match) => `openapi/${match[2]}-${match[3]}.md`,
      },
      // Swagger YAML
      {
        regex: /https?:\/\/openbanking-brasil\.github\.io\/(draft-)?openapi\/swagger-apis\/([\w-]+)\/([\d.]+)\.yml/i,
        build: (match) => `openapi/${match[2]}-${match[3]}.md`,
      },
      // Dicionário de dados CSV
      {
        regex: /https?:\/\/openbanking-brasil\.github\.io\/(draft-)?openapi\/dictionary\/([\w-]+)\.csv/i,
        build: (match) => `openapi/dictionary-${match[2]}.md`,
      },
      // BCB Normativo
      {
        regex: /https?:\/\/www\.bcb\.gov\.br\/estabilidadefinanceira\/exibenormativo\?tipo=([^&]+)&numero=(\d+)/i,
        build: (match) => normativoTarget(match[1], match[2]),
      },
      // Open Finance Atlassian
      {
        regex: /https?:\/\/openfinancebrasil\.atlassian\.net\/wiki\/spaces\/OF\/pages\/(\d+)\/([\w-]+)/i,
        build: (match) => `guides/${match[2]}.md`,
      },
      // RFCs e especificações - manter externo
      {
        regex: /https?:\/\/(tools\.ietf\.org|datatracker\.ietf\.org|openid\.net)\/.+/i,
        build: () => null, // null = não modificar
      },
      // Exemplos de API - manter externo
      {
        regex: /https?:\/\/api\.(banco|edbank)\.com\.br\/.+/i,
        build: () => null,
      },
      // localhost - manter externo
      {
        regex: /https?:\/\/localhost.+/i,
        build: () => null,
      },
    ];

    for (const pattern of patterns) {
      pattern.regex.lastIndex = 0;
      const match = pattern.regex.exec(url);
      if (match) {
        return toLocalLink(filePath, pattern.build(match));
      }
    }

    return null; // URL não mapeada
  }

  /**
   * Processa um arquivo markdown
   */
  async processFile(filePath) {
    try {
      let content = await fs.readFile(filePath, "utf-8");
      const originalContent = content;
      const relativePath = path.relative(process.cwd(), filePath);
      
      // Encontrar e substituir links
      const linkRegex = /\[([^\]]*)\]\((https?:\/\/[^)]+)\)/gi;
      let match;
      let modified = false;
      const fileChanges = [];
      
      // Criar mapa de substituições para evitar duplicatas
      const replacements = new Map();
      
      while ((match = linkRegex.exec(content)) !== null) {
        const [fullMatch, text, url] = match;
        const localPath = this.urlToLocalPath(url, filePath);
        
        if (localPath) {
          replacements.set(fullMatch, {
            original: fullMatch,
            newText: `[${text}](${localPath})`,
            url,
            localPath,
            text,
          });
        }
      }
      
      // Aplicar substituições
      replacements.forEach((repl) => {
        content = content.replace(repl.original, repl.newText);
        fileChanges.push({
          from: repl.url,
          to: repl.localPath,
          text: repl.text,
        });
        this.stats.linksUpdated++;
        modified = true;
      });
      
      // Se houve modificações, salvar arquivo
      if (modified) {
        await fs.writeFile(filePath, content, "utf-8");
        this.stats.filesModified++;
        console.log(`   ✓ ${path.basename(filePath)}: ${fileChanges.length} link(s) atualizado(s)`);
        
        this.changes.push({
          file: relativePath,
          changes: fileChanges,
        });
      }
      
      this.stats.filesProcessed++;
      return { file: relativePath, changes: fileChanges.length, modified };
    } catch (error) {
      console.error(`   ✗ Erro em ${path.basename(filePath)}: ${error.message}`);
      return null;
    }
  }

  /**
   * Processa diretório recursivamente
   */
  async processDirectory(dirPath, basePath = "") {
    const fullPath = path.join(basePath, dirPath);
    
    try {
      await fs.access(fullPath);
    } catch {
      console.warn(`⚠️  Diretório não encontrado: ${fullPath}`);
      return;
    }
    
    const entries = await fs.readdir(fullPath, { withFileTypes: true });
    
    for (const entry of entries) {
      const entryPath = path.join(fullPath, entry.name);
      
      if (entry.isDirectory()) {
        await this.processDirectory(entry.name, fullPath);
      } else if (entry.isFile() && path.extname(entry.name) === ".md") {
        await this.processFile(entryPath);
      }
    }
  }

  /**
   * Gera relatório de mudanças
   */
  async generateReport() {
    const report = {
      generatedAt: new Date().toISOString(),
      statistics: this.stats,
      changes: this.changes,
    };
    
    await fs.mkdir(OUTPUT_DIR, { recursive: true });
    
    // JSON
    await fs.writeFile(
      path.join(OUTPUT_DIR, "links-updated-report.json"),
      JSON.stringify(report, null, 2)
    );
    
    // Markdown
    const mdLines = [
      "# 🔄 Relatório de Atualização de Links",
      "",
      `**Gerado em:** ${new Date().toLocaleString("pt-BR")}`,
      "",
      "## 📊 Estatísticas",
      "",
      "| Métrica | Valor |",
      "|---------|-------|",
      `| Arquivos Processados | ${this.stats.filesProcessed} |`,
      `| Arquivos Modificados | ${this.stats.filesModified} |`,
      `| Links Atualizados | ${this.stats.linksUpdated} |`,
      "",
      "## 📝 Mudanças por Arquivo",
      "",
    ];
    
    this.changes.forEach((file) => {
      mdLines.push(`### ${file.file}`);
      mdLines.push("");
      file.changes.forEach((change) => {
        mdLines.push(`- \`${change.from}\` → \`${change.to}\``);
      });
      mdLines.push("");
    });
    
    await fs.writeFile(
      path.join(OUTPUT_DIR, "links-updated-report.md"),
      mdLines.join("\n")
    );
    
    console.log(`\n📄 Relatórios gerados em ${OUTPUT_DIR}/`);
  }

  /**
   * Executa o processo
   */
  async run() {
    console.log("🔄 Atualizando links nos arquivos markdown...\n");
    
    console.log(`📂 Processando: ${REFERENCES_DIR}`);
    await this.processDirectory(REFERENCES_DIR);
    
    console.log("\n✅ Atualização concluída!");
    console.log(`📊 Estatísticas:`);
    console.log(`   - Arquivos processados: ${this.stats.filesProcessed}`);
    console.log(`   - Arquivos modificados: ${this.stats.filesModified}`);
    console.log(`   - Links atualizados: ${this.stats.linksUpdated}`);
    
    await this.generateReport();
    console.log("\n🎉 Processo finalizado!");
  }
}

// Executar
const updater = new LinkUpdater();
updater.run().catch((error) => {
  console.error("❌ Erro fatal:", error);
  process.exit(1);
});
