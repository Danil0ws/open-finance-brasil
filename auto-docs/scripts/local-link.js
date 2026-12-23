// Resolve o destino local de um link externo, usado por remap-links.js e
// update-links-from-mapping.js.
const fs = require("fs");
const path = require("path");

const PROJECT_ROOT = path.dirname(__dirname);
const REFERENCES_DIR = path.join(PROJECT_ROOT, "data/references");
// No CI, o acervo publicado (checkout da main) tem arquivos que data/ não tem.
const PUBLISHED_REFERENCES_DIR = path.join(PROJECT_ROOT, "../../main-repo/references");

// Recebe um destino relativo a references/ e devolve o caminho relativo ao
// arquivo que contém o link, ou null se o destino não existe (mantém a URL).
function toLocalLink(fromFile, target) {
  if (!target) return null;
  const exists = [REFERENCES_DIR, PUBLISHED_REFERENCES_DIR].some((dir) =>
    fs.existsSync(path.join(dir, target))
  );
  if (!exists) return null;
  const relative = path.relative(path.dirname(fromFile), path.join(REFERENCES_DIR, target));
  return encodeURI(relative.split(path.sep).join("/"));
}

// "Instrução Normativa BCB", 104 -> regulatory/Instrucao_Normativa_BCB_104.md
function normativoTarget(tipo, numero) {
  const name = decodeURIComponent(tipo)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "_");
  return `regulatory/${name}_${numero}.md`;
}

module.exports = { REFERENCES_DIR, normativoTarget, toLocalLink };
