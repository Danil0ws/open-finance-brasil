#!/usr/bin/env node

/**
 * swagger-2-llms
 *
 * Clona o repositório OpenBanking-Brasil/all-services-repo,
 * percorre recursivamente em busca de arquivos Swagger / OpenAPI
 * (YAML e JSON) e gera:
 *
 *   - llms.txt          → formato llmstxt.org (índice com links)
 *   - docs/<slug>.md    → detalhe completo de cada API
 *   - llms-full.txt     → versão expandida com todo o conteúdo inline
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const yaml = require("js-yaml");

// ── Configuração ────────────────────────────────────────────
const REPO_URL =
  "https://github.com/OpenBanking-Brasil/all-services-repo.git";
const CLONE_DIR = path.join(__dirname, "all-services-repo");
const OUTPUT_DIR = path.join(__dirname, "docs");
const OUTPUT_LLMS = path.join(OUTPUT_DIR, "llms.txt");
const OUTPUT_FULL = path.join(OUTPUT_DIR, "llms-full.txt");

// ── 1. Clone (ou pull se já existir) ────────────────────────
function cloneOrPull() {
  if (fs.existsSync(path.join(CLONE_DIR, ".git"))) {
    console.log("⟳  Repositório já existe. Atualizando com git pull…");
    execSync("git pull --ff-only", { cwd: CLONE_DIR, stdio: "inherit" });
  } else {
    console.log("⬇  Clonando repositório…");
    execSync(`git clone --depth 1 ${REPO_URL} "${CLONE_DIR}"`, {
      stdio: "inherit",
    });
  }
}

// ── 2. Percorrer recursivamente ─────────────────────────────
function walk(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (["node_modules", ".git", "vendor"].includes(entry.name)) continue;
      results = results.concat(walk(fullPath));
    } else if (isSpecFile(entry.name)) {
      results.push(fullPath);
    }
  }
  return results;
}

function isSpecFile(name) {
  const lower = name.toLowerCase();
  return (
    lower.endsWith(".yaml") ||
    lower.endsWith(".yml") ||
    lower.endsWith(".json")
  );
}

// ── 3. Tentar parsear como OpenAPI / Swagger ────────────────
function parseSpec(filePath) {
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    let doc;
    if (filePath.endsWith(".json")) {
      doc = JSON.parse(raw);
    } else {
      doc = yaml.load(raw);
    }
    if (!doc || typeof doc !== "object") return null;

    const isOpenApi3 =
      typeof doc.openapi === "string" && doc.openapi.startsWith("3");
    const isSwagger2 =
      typeof doc.swagger === "string" && doc.swagger.startsWith("2");
    if (!isOpenApi3 && !isSwagger2) return null;

    return doc;
  } catch {
    return null;
  }
}

// ── 4. Extrair informações relevantes ───────────────────────
function extractInfo(doc, filePath) {
  const info = doc.info || {};
  const title = info.title || "Sem título";
  const version = info.version || "—";
  const description = (info.description || "").trim();
  const specVersion = doc.openapi || doc.swagger || "";

  const endpoints = [];
  if (doc.paths) {
    for (const [pathStr, methods] of Object.entries(doc.paths)) {
      if (!methods || typeof methods !== "object") continue;
      for (const [method, operation] of Object.entries(methods)) {
        if (method.startsWith("$") || method === "parameters") continue;
        const summary = operation.summary || operation.operationId || "";
        const opDescription = operation.description || "";
        endpoints.push({
          method: method.toUpperCase(),
          path: pathStr,
          summary,
          description: opDescription,
        });
      }
    }
  }

  return { title, version, description, endpoints, filePath, specVersion };
}

// ── 5. Slug para nome de arquivo ────────────────────────────
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

// ── 6. Agrupar APIs por categoria ───────────────────────────
function categorize(apis) {
  const categories = new Map();

  for (const api of apis) {
    const t = api.title.toLowerCase();
    let cat;

    if (t.includes("payment") || t.includes("pix") || t.includes("automatic payment"))
      cat = "Pagamentos (Payments)";
    else if (t.includes("account")) cat = "Contas (Accounts)";
    else if (t.includes("credit-card") || t.includes("credit card"))
      cat = "Cartões de Crédito (Credit Cards)";
    else if (t.includes("loan")) cat = "Empréstimos (Loans)";
    else if (t.includes("customer")) cat = "Clientes (Customers)";
    else if (t.includes("investment") || t.includes("capitalization") || t.includes("pension"))
      cat = "Investimentos e Previdência";
    else if (t.includes("insurance") || t.includes("seguro"))
      cat = "Seguros (Insurance)";
    else if (t.includes("opendata") || t.includes("dados abertos") || t.includes("open data"))
      cat = "Dados Abertos (Open Data)";
    else if (t.includes("webhook")) cat = "Webhook";
    else if (t.includes("enrollment")) cat = "Enrollment";
    else if (t.includes("exchange") || t.includes("câmbio"))
      cat = "Câmbio (Exchange)";
    else if (t.includes("acquiring")) cat = "Credenciamento (Acquiring)";
    else if (t.includes("portability") || t.includes("portabilidade"))
      cat = "Portabilidade de Crédito";
    else cat = "Outros";

    if (!categories.has(cat)) categories.set(cat, []);
    categories.get(cat).push(api);
  }

  return categories;
}

// ── 7. Gerar arquivo .md individual por API ─────────────────
function buildApiMarkdown(api) {
  const lines = [];
  const relPath = path.relative(CLONE_DIR, api.filePath);

  lines.push(`# ${api.title}`);
  lines.push("");
  lines.push(`> ${firstSentence(api.description) || api.title} — v${api.version}`);
  lines.push("");
  lines.push(`- **Versão:** ${api.version}`);
  lines.push(`- **Spec:** ${api.specVersion}`);
  lines.push(`- **Arquivo fonte:** \`${relPath}\``);
  lines.push(`- **Repositório:** [OpenBanking-Brasil/all-services-repo](https://github.com/OpenBanking-Brasil/all-services-repo)`);
  lines.push("");

  if (api.description) {
    lines.push("## Descrição");
    lines.push("");
    lines.push(api.description);
    lines.push("");
  }

  if (api.endpoints.length > 0) {
    lines.push("## Endpoints");
    lines.push("");
    for (const ep of api.endpoints) {
      const summary = ep.summary.replace(/\n/g, " ").trim();
      lines.push(`### \`${ep.method} ${ep.path}\``);
      if (summary) lines.push(`${summary}`);
      if (ep.description) {
        const desc = ep.description.replace(/\n/g, " ").trim();
        if (desc && desc !== summary) {
          lines.push("");
          lines.push(desc);
        }
      }
      lines.push("");
    }
  }

  return lines.join("\n");
}

function firstSentence(text) {
  if (!text) return "";
  const clean = text.replace(/\n/g, " ").trim();
  const match = clean.match(/^(.+?[.!?])\s/);
  return match ? match[1] : clean.slice(0, 200);
}

// ── 8. Gerar llms.txt (formato llmstxt.org) ─────────────────
function buildLlmsTxt(apis, categories) {
  const lines = [];

  // H1 — nome do projeto (obrigatório)
  lines.push("# Open Finance Brasil — API Catalog");
  lines.push("");

  // Blockquote — resumo curto
  lines.push(
    "> Catálogo consolidado de todas as APIs do ecossistema Open Finance Brasil " +
    "(antigo Open Banking Brasil), extraído automaticamente das specs OpenAPI/Swagger " +
    "do repositório oficial `OpenBanking-Brasil/all-services-repo`. " +
    `Contém ${apis.length} APIs cobrindo contas, pagamentos, cartões, empréstimos, ` +
    "investimentos, seguros, câmbio, dados abertos e mais."
  );
  lines.push("");

  // Detalhes adicionais (parágrafos livres, sem headings)
  lines.push(
    `Gerado em ${new Date().toISOString().slice(0, 10)}. ` +
    "Cada link abaixo aponta para um arquivo Markdown com a descrição completa " +
    "da API, incluindo todos os endpoints (método, path e resumo). " +
    "Os arquivos podem ser consumidos individualmente ou em conjunto via `llms-full.txt`."
  );
  lines.push("");

  // Seções H2 — file lists por categoria
  for (const [cat, catApis] of categories) {
    lines.push(`## ${cat}`);
    lines.push("");
    for (const api of catApis) {
      const slug = slugify(`${api.title}-v${api.version}`);
      const mdFile = `docs/${slug}.md`;
      const shortDesc = firstSentence(api.description) || `v${api.version}`;
      lines.push(`- [${api.title} v${api.version}](${mdFile}): ${shortDesc}`);
    }
    lines.push("");
  }

  // Seção Optional — referências externas
  lines.push("## Optional");
  lines.push("");
  lines.push(
    "- [Repositório oficial](https://github.com/OpenBanking-Brasil/all-services-repo): " +
    "Código-fonte das specs OpenAPI/Swagger do Open Finance Brasil"
  );
  lines.push(
    "- [Portal Open Finance Brasil](https://openfinancebrasil.org.br): " +
    "Site oficial com documentação regulatória e guias de implementação"
  );
  lines.push(
    "- [Área Desenvolvedor](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/overview): " +
    "Wiki técnica com detalhes de implementação e changelog"
  );
  lines.push("");

  return lines.join("\n");
}

// ── 9. Gerar llms-full.txt (conteúdo expandido) ─────────────
function buildLlmsFullTxt(apis, categories) {
  const lines = [];

  lines.push("# Open Finance Brasil — API Catalog (Full)");
  lines.push("");
  lines.push(
    "> Versão expandida do llms.txt com o conteúdo completo de todas as APIs inline. " +
    `Contém ${apis.length} APIs e ${apis.reduce((s, a) => s + a.endpoints.length, 0)} endpoints.`
  );
  lines.push("");
  lines.push(
    `Gerado em ${new Date().toISOString().slice(0, 10)} a partir do repositório ` +
    "`OpenBanking-Brasil/all-services-repo`."
  );
  lines.push("");

  for (const [cat, catApis] of categories) {
    lines.push(`## ${cat}`);
    lines.push("");

    for (const api of catApis) {
      const slug = slugify(`${api.title}-v${api.version}`);
      const mdFile = `docs/${slug}.md`;
      const content = buildApiMarkdown(api);

      lines.push(`<doc url="${mdFile}">`);
      lines.push(content);
      lines.push("</doc>");
      lines.push("");
    }
  }

  return lines.join("\n");
}

// ── Main ────────────────────────────────────────────────────
function main() {
  console.log("━━━ swagger-2-llms ━━━\n");

  // 1. Clone
  cloneOrPull();

  // 2. Buscar arquivos
  console.log("\n🔍 Buscando arquivos YAML/JSON…");
  const files = walk(CLONE_DIR);
  console.log(`   Encontrados: ${files.length} arquivos candidatos`);

  // 3. Parsear specs
  console.log("📄 Parseando specs OpenAPI / Swagger…");
  const apis = [];
  for (const f of files) {
    const doc = parseSpec(f);
    if (doc) {
      apis.push(extractInfo(doc, f));
    }
  }
  console.log(`   APIs válidas: ${apis.length}`);

  // Ordenar por título
  apis.sort((a, b) => a.title.localeCompare(b.title));

  // 4. Categorizar
  const categories = categorize(apis);

  // 5. Criar pasta docs/
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  // 6. Gerar um .md por API
  console.log("📝 Gerando arquivos .md individuais…");
  for (const api of apis) {
    const slug = slugify(`${api.title}-v${api.version}`);
    const mdPath = path.join(OUTPUT_DIR, `${slug}.md`);
    fs.writeFileSync(mdPath, buildApiMarkdown(api), "utf-8");
  }

  // 7. Gerar llms.txt
  const llmsTxt = buildLlmsTxt(apis, categories);
  fs.writeFileSync(OUTPUT_LLMS, llmsTxt, "utf-8");

  // 8. Gerar llms-full.txt
  const llmsFullTxt = buildLlmsFullTxt(apis, categories);
  fs.writeFileSync(OUTPUT_FULL, llmsFullTxt, "utf-8");

  const totalEndpoints = apis.reduce(
    (sum, api) => sum + api.endpoints.length,
    0
  );

  console.log(`\n✅ Arquivos gerados:`);
  console.log(`   llms.txt       → índice no formato llmstxt.org`);
  console.log(`   llms-full.txt  → conteúdo completo expandido`);
  console.log(`   docs/*.md      → ${apis.length} arquivos individuais`);
  console.log(`   ${apis.length} APIs | ${totalEndpoints} endpoints`);
}

main();
