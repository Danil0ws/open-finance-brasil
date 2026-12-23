// copy-docs.js
const fs = require("fs").promises;
const path = require("path");

// Detectar pasta raiz do projeto
const SCRIPT_DIR = __dirname;
const PROJECT_ROOT = path.dirname(SCRIPT_DIR);

// Extensões a ignorar
const IGNORED_EXTENSIONS = [
  ".png",
  ".jpg",
  ".jpeg",
  ".gif",
  ".svg",
  ".webp",
  ".pdf",
  ".json",
];

// Pastas/arquivos a ignorar completamente
const IGNORED_PATHS = new Set([
  ".git",
  ".gitignore",
  "node_modules",
  ".DS_Store",
  ".env",
  ".venv",
  ".gitkeep",
  "UI", // site do swagger-ui em all-services-repo
]);

// Mapeamento de origem -> destino (relativo à pasta raiz do projeto)
const fileMappings = [
  {
    source: "swagger/docs",
    destination: "data/references/openapi",
  },
  {
    source: "swagger/all-services-repo",
    destination: "data/references/openapi",
  },
  {
    source: "bcb/markdown",
    destination: "data/references",
  },
  {
    source: "add/openfinance_markdown",
    destination: "data/references/guides",
  },
  {
    source: "certification/data-simple",
    destination: "data/references/certification",
  },
  {
    source: "yt/subtitles",
    destination: "data/references/subtitles",
  },
];

// Função utilitária para resolver caminhos absolutos
function resolveFromRoot(relativePath) {
  return path.join(PROJECT_ROOT, relativePath);
}

function shouldIgnoreFile(filename) {
  const ext = path.extname(filename).toLowerCase();
  return IGNORED_EXTENSIONS.includes(ext);
}

function shouldIgnorePath(pathname) {
  return IGNORED_PATHS.has(pathname);
}

// Nomes reservados pelo Windows/OneDrive (não podem ser usados como nome de arquivo)
const RESERVED_NAMES = new Set([
  "CON", "PRN", "AUX", "NUL",
  "COM1", "COM2", "COM3", "COM4", "COM5", "COM6", "COM7", "COM8", "COM9",
  "LPT1", "LPT2", "LPT3", "LPT4", "LPT5", "LPT6", "LPT7", "LPT8", "LPT9",
]);

/**
 * Sanitiza um nome de arquivo ou pasta para ser compatível com a
 * sincronização do OneDrive / SharePoint.
 *
 * Corrige os problemas que impedem a sincronização:
 * - Caracteres inválidos: " * : < > ? / \ | e caracteres de controle
 * - Nome iniciando/terminando com espaço
 * - Nome terminando com ponto
 * - Nome iniciando com dois pontos ("..")
 * - Prefixos e nomes reservados (~$, .lock, CON, PRN, etc.)
 *
 * @param {string} name Nome original
 * @param {boolean} isFile Se true, preserva a extensão ao sanitizar
 * @returns {string} Nome sanitizado (nunca vazio)
 */
function sanitizeName(name, isFile = false) {
  const ext = isFile ? path.extname(name) : "";
  let base = isFile ? name.slice(0, name.length - ext.length) : name;

  // 1. Remover caracteres inválidos e de controle -> "_"
  //    (inclui " * : < > ? / \ | e ASCII 0-31)
  base = base.replace(/["*:<>?/\\|]/g, "_").replace(/[\x00-\x1f]/g, "");
  const cleanExt = ext.replace(/["*:<>?/\\|]/g, "_").replace(/[\x00-\x1f]/g, "");

  // 2. Colapsar sequências de "." no início (ex.: ".." vira ".")
  base = base.replace(/^\.+/, (m) => (m.length > 1 ? "" : m));

  // 3. Remover espaços no início e espaços/pontos no final
  base = base.replace(/^\s+/, "").replace(/[\s.]+$/, "");

  // 4. Corrigir prefixos reservados (~$ é usado por arquivos temporários do Office)
  base = base.replace(/^~\$/, "_");

  // 5. Nomes reservados do Windows -> prefixar com "_"
  if (RESERVED_NAMES.has(base.toUpperCase())) {
    base = `_${base}`;
  }

  // 6. Nome ".lock" reservado
  if (base.toLowerCase() === ".lock") {
    base = "_lock";
  }

  // 7. Garantir que não ficou vazio
  if (base.length === 0) {
    base = "_";
  }

  return `${base}${cleanExt}`;
}

async function copyFiles() {
  try {
    let totalCopied = 0;
    let totalIgnored = 0;
    let successMappings = 0;
    let failedMappings = 0;

    for (const mapping of fileMappings) {
      const { source, destination } = mapping;
      const sourcePath = resolveFromRoot(source);
      const destPath = resolveFromRoot(destination);

      console.log(`\n📂 Processando: ${source} → ${destination}`);

      // Verificar se a origem existe
      try {
        await fs.access(sourcePath);
      } catch {
        console.log(`   ⚠️  Origem não encontrada: ${sourcePath}`);
        failedMappings++;
        continue;
      }

      // Copia recursivamente
      let copiedCount = 0;
      let ignoredCount = 0;
      let dirCount = 0;

      const copyRecursive = async (srcDir, destDir, depth = 0) => {
        try {
          await fs.access(srcDir);
        } catch {
          console.log(`   ⚠️  Não conseguiu acessar: ${srcDir}`);
          return;
        }

        await fs.mkdir(destDir, { recursive: true });
        const entries = await fs.readdir(srcDir, { withFileTypes: true });
        if (entries.length === 0) {
          console.log(`   ℹ️  Pasta vazia: ${srcDir}`);
          return;
        }

        for (const entry of entries) {
          const srcPath = path.join(srcDir, entry.name);
          // Sanitiza o nome no destino para não quebrar a sincronização do OneDrive
          const safeName = sanitizeName(entry.name, entry.isFile());
          const destPathEntry = path.join(destDir, safeName);

          try {
            // Ignorar pastas/arquivos específicos
            if (shouldIgnorePath(entry.name)) {
              ignoredCount++;
              continue;
            }

            if (entry.isDirectory()) {
              // Criar diretório de destino e processar recursivamente
              await fs.mkdir(destPathEntry, { recursive: true });
              dirCount++;
              
              // Mostrar progresso a cada 100 pastas
              if (dirCount % 100 === 0) {
                process.stdout.write(`  📂 ${dirCount} pastas processadas...\r`);
              }
              
              await copyRecursive(srcPath, destPathEntry, depth + 1);
            } else if (entry.isFile()) {
              // Ignora arquivos não permitidos
              if (shouldIgnoreFile(entry.name)) {
                ignoredCount++;
                continue;
              }

              // Copiar arquivo
              await fs.copyFile(srcPath, destPathEntry);
              copiedCount++;
              
              // Mostrar progresso a cada 100 arquivos
              if (copiedCount % 100 === 0) {
                process.stdout.write(`  ✓ ${copiedCount} arquivos copiados...\r`);
              }
            }
          } catch (error) {
            // Log de erros individuais
            console.error(`   ❌ Erro ao copiar ${entry.name}: ${error.message}`);
            ignoredCount++;
          }
        }
      };

      try {
        await copyRecursive(sourcePath, destPath);
        console.log(
          `\n   ✅ Concluído: ${copiedCount} arquivo(s) copiado(s), ${ignoredCount} ignorado(s)`,
        );
        totalCopied += copiedCount;
        totalIgnored += ignoredCount;
        successMappings++;
      } catch (error) {
        console.error(`\n   ❌ Erro ao processar mapping: ${error.message}`);
        failedMappings++;
      }
    }

    console.log("\n" + "=".repeat(60));
    console.log(`📊 RESUMO FINAL:`);
    console.log(`   • Mapeamentos processados: ${successMappings}/${fileMappings.length}`);
    console.log(`   • Total de arquivos copiados: ${totalCopied}`);
    console.log(`   • Total de arquivos ignorados: ${totalIgnored}`);
    if (failedMappings > 0) {
      console.log(`   • Mapeamentos com falha: ${failedMappings}`);
    }
    console.log("=".repeat(60));

    if (successMappings === 0) {
      console.error("\n❌ Nenhum mapeamento foi processado com sucesso!");
      process.exit(1);
    }

    console.log("\n🎉 Processo finalizado com sucesso!");
  } catch (error) {
    console.error("❌ Erro fatal:", error.message);
    process.exit(1);
  }
}

copyFiles();
