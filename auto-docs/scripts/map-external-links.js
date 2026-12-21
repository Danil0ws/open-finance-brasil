// map-external-links.js
// Script para mapear links externos em arquivos markdown de documentação
const fs = require("fs").promises;
const path = require("path");

// Detectar pasta raiz do projeto
const SCRIPT_DIR = __dirname;
const PROJECT_ROOT = path.dirname(SCRIPT_DIR);

// Configurações
const CONFIG = {
  // Diretórios a escanear (relativo à raiz)
  sourceDirectories: [
    {
      path: path.join(PROJECT_ROOT, "add/openfinance_markdown"),
      alias: "openfinance",
      description: "Documentação Open Finance Brasil",
    },
  ],
  // Diretório de saída para relatórios
  outputDir: path.join(PROJECT_ROOT, "data/link-mapping"),
  // Extensões de arquivo a processar
  extensions: [".md"],
  // Padrões de links a detectar
  linkPatterns: {
    external: /https?:\/\/[^\s\)]+/gi,
    internal: /\[([^\]]+)\]\((?!http)([^)]+)\)/gi,
  },
};

class LinkMapper {
  constructor() {
    this.linkDatabase = new Map();
    this.fileDatabase = new Map();
    this.stats = {
      totalFiles: 0,
      totalLinks: 0,
      externalLinks: 0,
      internalLinks: 0,
      brokenLinks: 0,
    };
  }

  /**
   * Extrai todos os links de um conteúdo markdown
   */
  extractLinks(content, filePath) {
    const links = {
      external: [],
      internal: [],
    };

    // Extrair links externos
    const externalRegex = /\[([^\]]*)\]\((https?:\/\/[^)]+)\)/gi;
    let match;
    while ((match = externalRegex.exec(content)) !== null) {
      links.external.push({
        text: match[1],
        url: match[2],
        line: this.getLineNumber(content, match.index),
        context: this.getContext(content, match.index),
      });
    }

    // Extrair links internos
    const internalRegex = /\[([^\]]*)\]\((?!http|#)([^)]+)\)/gi;
    while ((match = internalRegex.exec(content)) !== null) {
      links.internal.push({
        text: match[1],
        target: match[2],
        line: this.getLineNumber(content, match.index),
        context: this.getContext(content, match.index),
      });
    }

    return links;
  }

  /**
   * Obtém o número da linha de um índice
   */
  getLineNumber(content, index) {
    return content.substring(0, index).split("\n").length;
  }

  /**
   * Obtém contexto ao redor do link
   */
  getContext(content, index, contextSize = 50) {
    const start = Math.max(0, index - contextSize);
    const end = Math.min(content.length, index + contextSize);
    return content.substring(start, end).replace(/\n/g, " ").trim();
  }

  /**
   * Processa um arquivo markdown
   */
  async processFile(filePath, sourceAlias) {
    try {
      const content = await fs.readFile(filePath, "utf-8");
      const relativePath = path.relative(process.cwd(), filePath);
      const fileName = path.basename(filePath);
      const dirName = path.dirname(relativePath);

      const links = this.extractLinks(content, filePath);

      // Armazena informações do arquivo
      const fileInfo = {
        path: relativePath,
        fileName,
        dirName,
        sourceAlias,
        links,
        stats: {
          external: links.external.length,
          internal: links.internal.length,
          total: links.external.length + links.internal.length,
        },
      };

      this.fileDatabase.set(relativePath, fileInfo);

      // Indexa links externos
      links.external.forEach((link) => {
        if (!this.linkDatabase.has(link.url)) {
          this.linkDatabase.set(link.url, {
            url: link.url,
            occurrences: [],
          });
        }
        this.linkDatabase.get(link.url).occurrences.push({
          file: relativePath,
          line: link.line,
          text: link.text,
          context: link.context,
        });
      });

      // Atualiza estatísticas
      this.stats.totalFiles++;
      this.stats.totalLinks += fileInfo.stats.total;
      this.stats.externalLinks += fileInfo.stats.external;
      this.stats.internalLinks += fileInfo.stats.internal;

      return fileInfo;
    } catch (error) {
      console.error(`Erro ao processar ${filePath}: ${error.message}`);
      return null;
    }
  }

  /**
   * Escaneia diretório recursivamente
   */
  async scanDirectory(dirPath, sourceAlias, basePath = "") {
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
          await this.scanDirectory(entry.name, sourceAlias, fullDirPath);
        } else if (entry.isFile() && CONFIG.extensions.includes(path.extname(entry.name))) {
          const result = await this.processFile(entryPath, sourceAlias);
          if (result && result.stats.total > 0) {
            console.log(`   ✓ [${this.stats.totalFiles}] ${path.basename(entryPath)} (${result.stats.total} links)`);
          }
        }
      } catch (error) {
        console.error(`   ⚠️  Erro em ${entry.name}: ${error.message}`);
        continue;
      }
    }
  }

  /**
   * Gera relatório JSON
   */
  async generateJSONReport() {
    const report = {
      metadata: {
        generatedAt: new Date().toISOString(),
        statistics: this.stats,
      },
      links: Array.from(this.linkDatabase.entries()).map(([url, data]) => ({
        url,
        occurrences: data.occurrences,
      })),
      files: Array.from(this.fileDatabase.entries()).map(([path, data]) => ({
        path,
        fileName: data.fileName,
        dirName: data.dirName,
        sourceAlias: data.sourceAlias,
        stats: data.stats,
        links: data.links,
      })),
    };

    return report;
  }

  /**
   * Gera relatório Markdown
   */
  async generateMarkdownReport() {
    const lines = [];

    lines.push("# 📊 Mapeamento de Links Externos - Documentação Open Finance");
    lines.push("");
    lines.push(`**Gerado em:** ${new Date().toLocaleString("pt-BR")}`);
    lines.push("");

    // Estatísticas gerais
    lines.push("## 📈 Estatísticas Gerais");
    lines.push("");
    lines.push("| Métrica | Valor |");
    lines.push("|---------|-------|");
    lines.push(`| Total de Arquivos | ${this.stats.totalFiles} |`);
    lines.push(`| Total de Links | ${this.stats.totalLinks} |`);
    lines.push(`| Links Externos | ${this.stats.externalLinks} |`);
    lines.push(`| Links Internos | ${this.stats.internalLinks} |`);
    lines.push("");

    // Top 10 links externos mais referenciados
    lines.push("## 🔗 Links Externos Mais Referenciados");
    lines.push("");
    lines.push("| URL | Arquivos |");
    lines.push("|-----|----------|");

    const sortedLinks = Array.from(this.linkDatabase.values())
      .sort((a, b) => b.occurrences.length - a.occurrences.length)
      .slice(0, 20);

    sortedLinks.forEach((link) => {
      const displayUrl = link.url.length > 80 ? link.url.substring(0, 77) + "..." : link.url;
      lines.push(`| ${displayUrl} | ${link.occurrences.length} |`);
    });
    lines.push("");

    // Detalhamento por arquivo
    lines.push("## 📁 Detalhamento por Arquivo");
    lines.push("");

    const filesByDir = {};
    this.fileDatabase.forEach((file) => {
      const dir = file.dirName;
      if (!filesByDir[dir]) filesByDir[dir] = [];
      filesByDir[dir].push(file);
    });

    Object.keys(filesByDir)
      .sort()
      .forEach((dir) => {
        lines.push(`### 📂 ${dir}`);
        lines.push("");

        filesByDir[dir].forEach((file) => {
          lines.push(`#### ${file.fileName}`);
          lines.push("");
          lines.push(`- **Links Externos:** ${file.stats.external}`);
          lines.push(`- **Links Internos:** ${file.stats.internal}`);
          lines.push("");

          if (file.links.external.length > 0) {
            lines.push("**Links Externos:**");
            lines.push("");
            file.links.external.forEach((link) => {
              lines.push(`- [${link.text || "sem texto"}](${link.url}) (Linha ${link.line})`);
            });
            lines.push("");
          }

          if (file.links.internal.length > 0) {
            lines.push("**Links Internos:**");
            lines.push("");
            file.links.internal.forEach((link) => {
              lines.push(`- [${link.text || "sem texto"}](${link.target}) (Linha ${link.line})`);
            });
            lines.push("");
          }
        });
      });

    // Índice de URLs únicas
    lines.push("## 📑 Índice de URLs Únicas");
    lines.push("");
    lines.push("```");
    this.linkDatabase.forEach((link, url) => {
      lines.push(url);
    });
    lines.push("```");
    lines.push("");

    return lines.join("\n");
  }

  /**
   * Gera mapeamento CSV simplificado
   */
  async generateCSVReport() {
    const lines = [];
    lines.push("URL,Arquivo,Linha,Texto,Contexto");

    this.linkDatabase.forEach((link) => {
      link.occurrences.forEach((occurrence) => {
        const escapedUrl = `"${occurrence.context.replace(/"/g, '""')}"`;
        const escapedContext = `"${occurrence.context.replace(/"/g, '""')}"`;
        lines.push(`"${link.url}","${occurrence.file}",${occurrence.line},"${occurrence.text}",${escapedContext}`);
      });
    });

    return lines.join("\n");
  }

  /**
   * Executa o processo completo de mapeamento
   */
  async run() {
    console.log("🚀 Iniciando mapeamento de links externos...\n");

    // Processa cada diretório fonte
    for (const source of CONFIG.sourceDirectories) {
      console.log(`📂 Escaneando: ${source.path} (${source.description})`);
      await this.scanDirectory(source.path, source.alias);
    }

    console.log("\n✅ Escaneamento concluído!");
    console.log(`📊 Estatísticas:`);
    console.log(`   - Arquivos processados: ${this.stats.totalFiles}`);
    console.log(`   - Links externos encontrados: ${this.stats.externalLinks}`);
    console.log(`   - Links internos encontrados: ${this.stats.internalLinks}`);
    console.log(`   - URLs únicas: ${this.linkDatabase.size}`);

    // Cria diretório de saída
    await fs.mkdir(CONFIG.outputDir, { recursive: true });
    console.log(`\n📁 Gerando relatórios em: ${CONFIG.outputDir}`);

    // Gera relatórios
    const jsonReport = await this.generateJSONReport();
    await fs.writeFile(
      path.join(CONFIG.outputDir, "link-mapping.json"),
      JSON.stringify(jsonReport, null, 2)
    );
    console.log("   ✓ link-mapping.json");

    const markdownReport = await this.generateMarkdownReport();
    await fs.writeFile(path.join(CONFIG.outputDir, "link-mapping.md"), markdownReport);
    console.log("   ✓ link-mapping.md");

    const csvReport = await this.generateCSVReport();
    await fs.writeFile(path.join(CONFIG.outputDir, "link-mapping.csv"), csvReport);
    console.log("   ✓ link-mapping.csv");

    // Gera arquivo de configuração para uso em scripts
    const configOutput = {
      generatedAt: new Date().toISOString(),
      sources: CONFIG.sourceDirectories,
      statistics: this.stats,
      uniqueURLs: Array.from(this.linkDatabase.keys()).sort(),
    };
    await fs.writeFile(
      path.join(CONFIG.outputDir, "mapping-config.json"),
      JSON.stringify(configOutput, null, 2)
    );
    console.log("   ✓ mapping-config.json");

    console.log("\n🎉 Mapeamento concluído com sucesso!");
  }
}

// Executa o script
const mapper = new LinkMapper();

mapper.run()
  .then(() => {
    console.log("\n✨ Script finalizado!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Erro fatal:", error);
    console.error(error.stack);
    process.exit(1);
  });
