#!/usr/bin/env node
// Coleta o diretório de participantes do Open Finance Brasil e, para cada
// servidor de autorização, o documento /.well-known/openid-configuration.
// Saída em data/participants/: JSON bruto e Markdown por participante.

const fs = require("fs/promises");
const path = require("path");

const PROJECT_ROOT = path.resolve(__dirname, "..");
const OUTPUT_DIR = path.join(PROJECT_ROOT, "data", "participants");
const PARTICIPANTS_URL =
  "https://data.directory.openbankingbrasil.org.br/participants";

const CONCURRENCY = 8;
const TIMEOUT_MS = 20000;
const RETRIES = 2;

// ---------- utilidades de rede ----------

async function fetchJson(url) {
  let lastError;
  for (let attempt = 1; attempt <= RETRIES + 1; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      lastError = err;
      if (attempt <= RETRIES) {
        await new Promise((r) => setTimeout(r, 500 * attempt));
      }
    }
  }
  throw new Error(`${lastError.message} (${url})`);
}

// Executa fn sobre os itens com no máximo `limit` chamadas em paralelo.
async function mapLimit(items, limit, fn) {
  let next = 0;
  const workers = Array.from(
    { length: Math.min(limit, items.length) },
    async () => {
      while (next < items.length) {
        const i = next++;
        await fn(items[i], i);
      }
    }
  );
  await Promise.all(workers);
}

// ---------- utilidades de nome ----------

function slug(text, maxLength = 60) {
  return String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, maxLength)
    .replace(/-+$/, "");
}

function safeName(text) {
  return String(text).replace(/[^A-Za-z0-9._-]/g, "_");
}

function participantFolder(p) {
  return `${slug(p.OrganisationName || p.RegisteredName) || "participante"}_${safeName(p.OrganisationId)}`;
}

// ---------- conversão JSON -> Markdown ----------

const isPrimitive = (v) => v === null || typeof v !== "object";

function cell(v) {
  if (v === null || v === undefined || v === "") return "—";
  const text = typeof v === "object" ? JSON.stringify(v) : String(v);
  return text.replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

// Campos escalares viram tabela; objetos e listas viram seções próprias.
function renderObject(obj, level) {
  const lines = [];
  const entries = Object.entries(obj);

  if (entries.length === 0) {
    return ["_(vazio)_", ""];
  }

  const scalars = entries.filter(([, v]) => isPrimitive(v));
  if (scalars.length) {
    lines.push("| Campo | Valor |", "| --- | --- |");
    for (const [k, v] of scalars) lines.push(`| ${cell(k)} | ${cell(v)} |`);
    lines.push("");
  }

  const heading = (lvl, text) => `${"#".repeat(Math.min(lvl, 6))} ${text}`;

  for (const [key, value] of entries) {
    if (isPrimitive(value)) continue;

    lines.push(heading(level, key), "");

    if (Array.isArray(value)) {
      if (value.length === 0) {
        lines.push("_(vazio)_", "");
        continue;
      }
      value.forEach((item, i) => {
        if (isPrimitive(item)) {
          lines.push(`- ${cell(item)}`);
        } else {
          lines.push("", heading(level + 1, `${key} [${i + 1}]`), "");
          lines.push(...renderObject(item, level + 2));
        }
      });
      lines.push("");
    } else {
      lines.push(...renderObject(value, level + 1));
    }
  }

  return lines;
}

function toMarkdown({ title, source, fetchedAt, data, extraSections = [] }) {
  const header = [
    `# ${title}`,
    "",
    `- **Fonte:** ${source}`,
    `- **Coletado em:** ${fetchedAt}`,
    "",
  ];
  return [...header, ...renderObject(data, 2), ...extraSections]
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trimEnd()
    .concat("\n");
}

// ---------- escrita ----------

const sortKeys = (obj) =>
  Object.fromEntries(Object.keys(obj).sort().map((k) => [k, obj[k]]));

// A API devolve as listas e as chaves de Flags em ordem aleatória; ordenar
// evita diferenças falsas.
function normalizeOrder(value) {
  if (Array.isArray(value)) {
    return value
      .map(normalizeOrder)
      .map((v) => [JSON.stringify(v), v])
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
      .map(([, v]) => v);
  }
  if (value === null || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.entries(value).map(([k, v]) => {
      const item = normalizeOrder(v);
      return [k, k === "Flags" && item ? sortKeys(item) : item];
    })
  );
}

const withoutDate = (text) => text.replace(/^- \*\*Coletado em:\*\* .*$/m, "");

// Mantém o arquivo (e a data da coleta) quando nada além da data mudou.
async function writeFile(file, content) {
  const previous = await fs.readFile(file, "utf8").catch((err) => {
    if (err.code === "ENOENT") return null;
    throw err;
  });
  if (previous !== null && withoutDate(previous) === withoutDate(content)) return;
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, content, "utf8");
}

async function writeJson(file, data) {
  await writeFile(file, JSON.stringify(data, null, 2) + "\n");
}

// ---------- fluxo principal ----------

async function main() {
  console.log("🚀 Módulo: Participantes Open Finance Brasil");
  console.log(`📥 Baixando ${PARTICIPANTS_URL}`);

  const participants = normalizeOrder(await fetchJson(PARTICIPANTS_URL));
  if (!Array.isArray(participants)) {
    throw new Error("Resposta inesperada: esperado uma lista de participantes");
  }
  await writeJson(path.join(OUTPUT_DIR, "raw", "participants.json"), participants);
  console.log(`✅ ${participants.length} participantes encontrados`);

  const fetchedAt = new Date().toISOString();

  // Um registro por participante, com um registro por servidor de autorização.
  const records = participants.map((p) => ({
    participant: p,
    folder: participantFolder(p),
    servers: (p.AuthorisationServers || []).map((s, i) => ({
      server: s,
      fileBase: safeName(s.AuthorisationServerId || `server-${i + 1}`),
      url: s.OpenIDDiscoveryDocument || null,
      result: null,
    })),
  }));

  const jobs = records.flatMap((r) => r.servers).filter((s) => s.url);
  console.log(`🔎 Coletando ${jobs.length} openid-configuration (concorrência ${CONCURRENCY})`);

  let done = 0;
  await mapLimit(jobs, CONCURRENCY, async (job) => {
    try {
      job.result = { ok: true, data: await fetchJson(job.url) };
    } catch (err) {
      job.result = { ok: false, error: err.message };
    }
    done++;
    if (done % 20 === 0 || done === jobs.length) {
      console.log(`   ${done}/${jobs.length}`);
    }
  });

  // Escreve os arquivos de cada participante.
  const index = [];
  for (const rec of records) {
    const dir = path.join(OUTPUT_DIR, rec.folder);
    const p = rec.participant;
    const serverRows = [];
    let okCount = 0;

    for (const s of rec.servers) {
      const mdName = `${s.fileBase}.openid-configuration.md`;
      const title = `openid-configuration: ${s.server.AuthorisationServerId || s.fileBase}`;
      let status;
      let body;

      if (!s.url) {
        status = "Sem OpenIDDiscoveryDocument";
        body = toMarkdown({
          title,
          source: "—",
          fetchedAt,
          data: { Status: status, AuthorisationServerId: s.server.AuthorisationServerId },
        });
      } else if (s.result.ok) {
        status = "OK";
        okCount++;
        await writeJson(path.join(dir, "raw", `${s.fileBase}.openid-configuration.json`), s.result.data);
        body = toMarkdown({
          title,
          source: s.url,
          fetchedAt,
          data: s.result.data,
        });
      } else {
        status = "Falha";
        body = toMarkdown({
          title,
          source: s.url,
          fetchedAt,
          data: { Status: status, Erro: s.result.error },
        });
      }

      await writeFile(path.join(dir, mdName), body);
      serverRows.push(
        `| ${cell(s.server.AuthorisationServerId)} | ${cell(s.server.Status)} | ${cell(s.server.Issuer)} | ${s.url ? `[link](${s.url})` : "—"} | ${status} | [${mdName}](./${mdName}) |`
      );
      if (status === "Falha") {
        index.push({ name: p.OrganisationName, error: s.result.error, url: s.url });
      }
    }

    // Documento do participante, sem a lista de servidores (que tem arquivo próprio).
    const { AuthorisationServers, ...participantData } = p;
    const serversSection = [
      "## Servidores de autorização",
      "",
      rec.servers.length
        ? [
            "| ID | Status | Issuer | Discovery | Coleta | Arquivo |",
            "| --- | --- | --- | --- | --- | --- |",
            ...serverRows,
          ].join("\n")
        : "_Nenhum servidor de autorização cadastrado._",
      "",
    ];

    await writeFile(
      path.join(dir, "README.md"),
      toMarkdown({
        title: p.OrganisationName || p.OrganisationId,
        source: PARTICIPANTS_URL,
        fetchedAt,
        data: participantData,
        extraSections: serversSection,
      })
    );

    rec.okCount = okCount;
  }

  // Índice geral.
  const totalServers = records.reduce((n, r) => n + r.servers.length, 0);
  const totalOk = records.reduce((n, r) => n + r.okCount, 0);
  const indexLines = [
    "# Participantes Open Finance Brasil",
    "",
    `- **Fonte:** ${PARTICIPANTS_URL}`,
    `- **Coletado em:** ${fetchedAt}`,
    `- **Participantes:** ${records.length}`,
    `- **Servidores de autorização:** ${totalServers}`,
    `- **openid-configuration coletados:** ${totalOk} de ${jobs.length} com discovery`,
    "",
    "| Participante | Registro | Status | Servidores | OpenID OK | Pasta |",
    "| --- | --- | --- | --- | --- | --- |",
    ...records.map(
      (r) =>
        `| ${cell(r.participant.OrganisationName)} | ${cell(r.participant.RegistrationNumber)} | ${cell(r.participant.Status)} | ${r.servers.length} | ${r.okCount} | [${r.folder}](./${r.folder}/README.md) |`
    ),
    "",
  ];
  if (index.length) {
    indexLines.push("## Falhas na coleta", "");
    for (const f of index) {
      indexLines.push(`- **${f.name}**: ${f.url} — ${f.error}`);
    }
    indexLines.push("");
  }
  await writeFile(path.join(OUTPUT_DIR, "README.md"), indexLines.join("\n"));

  console.log(`\n✅ Concluído: ${records.length} participantes, ${totalOk}/${jobs.length} openid-configuration salvos`);
  if (index.length) console.log(`⚠️  ${index.length} falhas (ver ${path.join("data", "participants", "README.md")})`);
  console.log(`📁 Saída: ${path.relative(PROJECT_ROOT, OUTPUT_DIR)}/`);
}

if (require.main === module) {
  main().catch((err) => {
    console.error("❌ Erro:", err.message);
    process.exit(1);
  });
}

module.exports = { normalizeOrder, toMarkdown, writeFile };
