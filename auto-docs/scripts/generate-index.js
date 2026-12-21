// generate-index.js
// Script para gerar o índice completo do acervo references/
const fs = require("fs").promises;
const path = require("path");

// Detectar pasta raiz do projeto
const SCRIPT_DIR = __dirname;
const PROJECT_ROOT = path.dirname(SCRIPT_DIR);

// Caminhos relativos à raiz do projeto
const REFERENCES_DIR = path.join(PROJECT_ROOT, "data/references");
const OUTPUT_FILE = path.join(REFERENCES_DIR, "INDEX.md");

class IndexGenerator {
  constructor() {
    this.stats = {
      totalDirs: 0,
      totalFiles: 0,
      categories: {},
    };
    this.structure = {};
  }

  /**
   * Escaneia diretório recursivamente
   */
  async scanDirectory(dirPath, depth = 0) {
    const entries = await fs.readdir(dirPath, { withFileTypes: true });
    const result = {
      dirs: [],
      files: [],
    };

    for (const entry of entries) {
      if (entry.name.startsWith(".")) continue; // Ignorar arquivos ocultos

      const fullPath = path.join(dirPath, entry.name);

      if (entry.isDirectory()) {
        this.stats.totalDirs++;
        result.dirs.push(entry.name);

        // Categorizar
        const category = this.categorize(entry.name);
        if (!this.stats.categories[category]) {
          this.stats.categories[category] = { dirs: 0, files: 0 };
        }
        this.stats.categories[category].dirs++;

        // Escanear recursivamente
        const subResult = await this.scanDirectory(fullPath, depth + 1);
        result[entry.name] = subResult;
      } else if (entry.isFile()) {
        this.stats.totalFiles++;
        result.files.push(entry.name);

        // Categorizar por extensão
        const ext = path.extname(entry.name);
        if (ext === ".md") {
          const category = this.categorize(dirPath);
          if (!this.stats.categories[category]) {
            this.stats.categories[category] = { dirs: 0, files: 0 };
          }
          this.stats.categories[category].files++;
        }
      }
    }

    return result;
  }

  /**
   * Categoriza diretório/arquivo
   */
  categorize(name) {
    if (name.includes("guide") || name.includes("Guide")) return "Guias";
    if (name.includes("swagger") || name.includes("openapi")) return "OpenAPI";
    if (name.includes("regulatory") || name.includes("Regulatory")) return "Regulatório";
    if (name.includes("report") || name.includes("Report")) return "Informes";
    return "Outros";
  }

  /**
   * Gera Markdown do índice
   */
  generateMarkdown(structure) {
    const lines = [];

    lines.push("# 📑 Índice do Acervo Local - Open Finance Brasil");
    lines.push("");
    lines.push(`> **Última atualização:** ${new Date().toLocaleString("pt-BR")}`);
    lines.push(`> **Total de diretórios:** ${this.stats.totalDirs}`);
    lines.push(`> **Total de arquivos:** ${this.stats.totalFiles}`);
    lines.push("");
    lines.push("Este índice lista todos os diretórios disponíveis em `references/`.");
    lines.push("");

    // Estatísticas
    lines.push("## 📊 Visão Geral");
    lines.push("");
    lines.push("| Categoria | Diretórios | Arquivos |");
    lines.push("|-----------|------------|----------|");

    Object.keys(this.stats.categories).forEach((category) => {
      const stats = this.stats.categories[category];
      lines.push(`| ${category} | ${stats.dirs} | ${stats.files} |`);
    });

    lines.push(`| **Total** | **${this.stats.totalDirs}** | **${this.stats.totalFiles}** |`);
    lines.push("");

    // Estrutura principal
    lines.push("## 📁 Estrutura Principal");
    lines.push("");
    lines.push("```");
    lines.push("references/");
    lines.push("├── guides/           # Guias e documentação técnica");
    lines.push("├── openapi/          # Especificações Swagger/OpenAPI");
    lines.push("├── regulatory/       # Normativos BCB");
    lines.push("├── reports/          # Informes e comunicados");
    lines.push("├── llms.txt          # Índice para LLMs (resumido)");
    lines.push("├── llms-full.txt     # Índice para LLMs (completo)");
    lines.push("└── INDEX.md          # Este arquivo");
    lines.push("```");
    lines.push("");

    // Lista de diretórios
    lines.push("## 📂 Lista Completa de Diretórios");
    lines.push("");

    this.generateDirectoryList(structure, lines, 0);

    lines.push("");
    lines.push("---");
    lines.push("");
    lines.push("**Gerado automaticamente pelo script `generate-index.js`**");

    return lines.join("\n");
  }

  /**
   * Gera lista recursiva de diretórios
   */
  generateDirectoryList(structure, lines, depth) {
    if (depth > 2) return; // Limitar profundidade

    Object.keys(structure).forEach((key) => {
      if (key === "dirs" || key === "files") return;

      const item = structure[key];
      const indent = "  ".repeat(depth);
      const icon = item.dirs && item.dirs.length > 0 ? "📂" : "📄";

      lines.push(`${indent}- ${icon} \`${key}/\``);

      if (item.dirs && depth < 2) {
        this.generateDirectoryList(item, lines, depth + 1);
      }
    });
  }

  /**
   * Executa geração do índice
   */
  async run() {
    console.log("🔄 Gerando índice do acervo...\n");

    try {
      await fs.access(REFERENCES_DIR);
    } catch {
      console.error(`❌ Diretório não encontrado: ${REFERENCES_DIR}`);
      process.exit(1);
    }

    console.log(`📂 Escaneando: ${REFERENCES_DIR}`);
    const structure = await this.scanDirectory(REFERENCES_DIR);

    console.log(`✅ ${this.stats.totalDirs} diretórios encontrados`);
    console.log(`✅ ${this.stats.totalFiles} arquivos encontrados`);
    console.log(`\n📊 Por categoria:`);

    Object.keys(this.stats.categories).forEach((category) => {
      const stats = this.stats.categories[category];
      console.log(`   - ${category}: ${stats.dirs} dirs, ${stats.files} arquivos`);
    });

    const markdown = this.generateMarkdown(structure);

    await fs.writeFile(OUTPUT_FILE, markdown);
    console.log(`\n✅ Índice salvo em: ${OUTPUT_FILE}`);
  }
}

// Executar
const generator = new IndexGenerator();
generator.run().catch((error) => {
  console.error("❌ Erro fatal:", error);
  process.exit(1);
});
