#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const os = require("os");

// Skill origem
const SKILL_SOURCE_DIR = path.join(
  __dirname,
  "..",
  "data"
);

// Destinos
const SKILL_DESTINATIONS = [
  path.join(os.homedir(), ".kiro", "skills", "open-finance-brasil"),

  path.join(os.homedir(), ".copilot", "skills", "open-finance-brasil"),
  path.join(os.homedir(), ".copilot", "agents", "open-finance-brasil"),

  path.join(os.homedir(), ".config", "opencode", "skills", "open-finance-brasil"),
  path.join(os.homedir(), "agents", "skills", "open-finance-brasil"),

  path.join(os.homedir(), ".windsurf", "skills", "open-finance-brasil"),
  path.join(os.homedir(), ".cursor", "skills", "open-finance-brasil"),
  path.join(os.homedir(), ".continue", "skills", "open-finance-brasil"),

  path.join(os.homedir(), ".skills", "open-finance-brasil"),

  path.join(os.homedir(), "Library/CloudStorage/OneDrive-BibliotecasCompartilhadas-LojasRiachueloS.A", "Open Finance - Tech - skill"),
];

function removeDirectoryRecursive(dirPath) {
  if (fs.existsSync(dirPath)) {
    fs.readdirSync(dirPath).forEach((file) => {
      const curPath = path.join(dirPath, file);
      if (fs.lstatSync(curPath).isDirectory()) {
        removeDirectoryRecursive(curPath);
      } else {
        fs.unlinkSync(curPath);
      }
    });
    fs.rmdirSync(dirPath);
  }
}

function copySkill(source, destination, ignoreGit = false) {
  try {
    // Remove a pasta destino se existir (resolve problemas de permissão)
    if (fs.existsSync(destination)) {
      try {
        removeDirectoryRecursive(destination);
      } catch (err) {
        console.warn(`   ⚠️  Não foi possível remover destino anterior: ${err.message}`);
      }
    }

    fs.mkdirSync(path.dirname(destination), { recursive: true });

    const copyOptions = {
      recursive: true,
      force: true,
    };

    // Se ignoreGit for true, adiciona filtro para ignorar .git
    if (ignoreGit) {
      copyOptions.filter = (src, dest) => {
        const relativePath = path.relative(source, src);
        return !relativePath.startsWith('.git');
      };
    }

    fs.cpSync(source, destination, copyOptions);

    console.log(`[OK] ${destination}`);
    return true;
  } catch (err) {
    console.error(`[ERRO] ${destination}`);
    console.error(`       ${err.message}`);
    return false;
  }
}

function main() {
  // Verifica se foi passado argumento --ignore-git
  const ignoreGit = process.argv.includes('--ignore-git');

  if (ignoreGit) {
    console.log("\n🚀 Copiando skill (ignorando .git)...\n");
  } else {
    console.log("\nCopiando skill open-finance-brasil...\n");
  }

  if (!fs.existsSync(SKILL_SOURCE_DIR)) {
    console.error(`Skill não encontrada: ${SKILL_SOURCE_DIR}`);
    process.exit(1);
  }

  let success = 0;
  let failure = 0;

  for (const dest of SKILL_DESTINATIONS) {
    if (copySkill(SKILL_SOURCE_DIR, dest, ignoreGit)) {
      success++;
    } else {
      failure++;
    }
  }

  console.log("\n------------------------------------");
  console.log(`Sucesso: ${success}`);
  console.log(`Falhas : ${failure}`);
  console.log("------------------------------------\n");
}

main();