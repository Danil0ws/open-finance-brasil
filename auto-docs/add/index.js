import axios from 'axios';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import TurndownService from 'turndown';

// ===== CONFIGURAÇÕES =====
const CONFLUENCE_URL = 'https://openfinancebrasil.atlassian.net/wiki';
const SPACE_KEY = 'OF';
const OUTPUT_DIR = './openfinance_markdown';
// Subpasta (dentro de cada contexto) onde as versões antigas são arquivadas.
const OLD_DIR_NAME = 'old';
// Subpasta onde os PDFs baixados serão salvos.
const PDF_DIR_NAME = 'pdfs';

// Quantos corpos de página buscar em paralelo. O espaço OF tem milhares de
// páginas, então um pouco de concorrência acelera bastante sem sobrecarregar.
const FETCH_CONCURRENCY = 10;
const IMAGE_FETCH_CONCURRENCY = 10;
// Tentativas por requisição antes de desistir (com backoff exponencial).
const MAX_RETRIES = 4;
const RETRY_BASE_DELAY_MS = 800;
// Tamanho mínimo de conteúdo (em caracteres) para considerar uma página válida.
const MIN_CONTENT_LENGTH = 50;

// Reconhece versões como "v5", "v5.0", "5.0.0" e pré-releases "v1.0.0-rc5.2".
// Grupos: 1 = versão numérica (com "v"), 2 = versão numérica (sem "v"),
//         3 = sufixo de pré-release (ex.: "rc5.2", "beta1").
const API_VERSION_PATTERN = /(?:^|[\s([_-])(?:v\.?\s?(\d+(?:\.\d+){0,3})|(\d+\.\d+(?:\.\d+){0,2}))(?:-([0-9a-z.]+))?(?=$|[\s)\]_-])/gi;
const CHANGELOG_PATTERN = /\b(change[ -]?logs?|release[ -]?notes?|notas?[ -]+de[ -]+vers[ãa]o|hist[óo]rico[ -]+de[ -]+alteraç[õo]es?)\b/i;
// =========================

const axiosInstance = axios.create({
  timeout: 60000,
  headers: {
    'User-Agent': 'Mozilla/5.0 (compatible; MyConfluenceDownloader/1.0)'
  }
});
const anonymousAxiosInstance = axios.create({
  timeout: 60000,
  headers: {
    'User-Agent': 'Mozilla/5.0 (compatible; MyConfluenceDownloader/1.0)'
  }
});

// Suporte opcional a autenticação via .env (para espaços não públicos).
const authUser = process.env.CONFLUENCE_USERNAME;
const authToken = process.env.CONFLUENCE_API_TOKEN;
const hasAuth = authUser && authToken
  && authUser !== 'seu-email@exemplo.com'
  && authToken !== 'cole-seu-token-do-confluence-aqui';
if (hasAuth) {
  axiosInstance.defaults.auth = { username: authUser, password: authToken };
}

// Configuração do Turndown
const turndownService = new TurndownService({
  headingStyle: 'atx',        // Usa # para títulos
  codeBlockStyle: 'fenced',   // Usa ``` para blocos de código
  emDelimiter: '_',           // Itálico com _
  strongDelimiter: '**',      // Negrito com **
  bulletListMarker: '-',      // Listas com -
});

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function requestWithRetry(config, client = axiosInstance) {
  let lastError;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      return await client.request(config);
    } catch (error) {
      lastError = error;
      const status = error.response?.status;

      // Erros definitivos de cliente não devem ser repetidos.
      if (status && status >= 400 && status < 500 && status !== 429) {
        throw error;
      }

      if (attempt < MAX_RETRIES) {
        const delay = RETRY_BASE_DELAY_MS * 2 ** attempt;
        console.warn(`   ⏳ Falha (${status || error.code || 'rede'}). Retry ${attempt + 1}/${MAX_RETRIES} em ${delay}ms...`);
        await sleep(delay);
      }
    }
  }

  throw lastError;
}

// Executa tarefas com um limite de concorrência, preservando a ordem do input.
async function mapWithConcurrency(items, limit, worker) {
  const results = new Array(items.length);
  let cursor = 0;

  async function runner() {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await worker(items[index], index);
    }
  }

  const runners = Array.from(
    { length: Math.min(limit, items.length) },
    () => runner()
  );
  await Promise.all(runners);

  return results;
}

// Busca a lista de páginas (metadados + versão) seguindo _links.next.
async function getAllPages(spaceKey) {
  const allPages = [];
  const limit = 100;
  let nextPath = `/rest/api/content?spaceKey=${encodeURIComponent(spaceKey)}&limit=${limit}&expand=version`;

  console.log(`🔍 Buscando páginas do espaço "${spaceKey}"...`);

  while (nextPath) {
    let response;
    try {
      response = await requestWithRetry({ method: 'get', url: `${CONFLUENCE_URL}${nextPath}` });
    } catch (error) {
      if (error.response?.status === 401) {
        console.error(`❌ Erro 401: o espaço "${spaceKey}" exige autenticação. Configure CONFLUENCE_USERNAME e CONFLUENCE_API_TOKEN no .env.`);
      } else {
        console.error('❌ Erro ao buscar páginas:', error.response?.data || error.message);
      }
      throw error;
    }

    const pages = response.data.results || [];
    allPages.push(...pages);
    console.log(`   → ${allPages.length} páginas listadas até agora...`);

    // A API do Confluence retorna o próximo caminho relativo em _links.next.
    nextPath = response.data._links?.next || null;
  }

  return allPages;
}

// Busca o corpo (body.storage) de uma página específica.
async function fetchPageBody(pageId) {
  const response = await requestWithRetry({
    method: 'get',
    url: `${CONFLUENCE_URL}/rest/api/content/${pageId}`,
    params: { expand: 'body.storage,version' }
  });
  return response.data;
}

function resolveConfluenceUrl(url) {
  if (!url) return null;
  if (/^https?:\/\//i.test(url)) return url;

  const baseUrl = new URL(CONFLUENCE_URL);
  if (url.startsWith(`${baseUrl.pathname}/`)) {
    return `${baseUrl.origin}${url}`;
  }

  if (url.startsWith('/download/')) {
    return `${CONFLUENCE_URL}${url}`;
  }

  if (url.startsWith('/rest/')) {
    return `${CONFLUENCE_URL}${url}`;
  }

  return new URL(url, `${CONFLUENCE_URL}/`).toString();
}

async function fetchPageAttachments(pageId) {
  const attachments = [];
  const limit = 100;
  let nextPath = `/rest/api/content/${pageId}/child/attachment?limit=${limit}`;

  while (nextPath) {
    const response = await requestWithRetry({
      method: 'get',
      url: resolveConfluenceUrl(nextPath)
    });
    attachments.push(...(response.data.results || []));
    nextPath = response.data._links?.next || null;
  }

  return attachments;
}

function decodeHtmlAttribute(value) {
  return String(value || '')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>');
}

function stripHtml(value) {
  return decodeHtmlAttribute(String(value || '').replace(/<[^>]*>/g, ''))
    .replace(/\s+/g, ' ')
    .trim();
}

function getHtmlAttribute(attributes, name) {
  const pattern = new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, 'i');
  return decodeHtmlAttribute(attributes.match(pattern)?.[1]);
}

function isImageAttachment(attachment) {
  const mediaType = String(attachment?.metadata?.mediaType || attachment?.mediaType || '');
  if (mediaType.toLowerCase().startsWith('image/')) return true;

  return /\.(avif|bmp|gif|jpe?g|png|svg|tiff?|webp)$/i.test(String(attachment?.title || ''));
}

function isPdfAttachment(attachment) {
  const mediaType = String(attachment?.metadata?.mediaType || attachment?.mediaType || '');
  if (mediaType.toLowerCase() === 'application/pdf') return true;

  return /\.pdf$/i.test(String(attachment?.title || ''));
}

function imageExtension(fileName, contentType) {
  const fileExtension = path.extname(String(fileName || '')).toLowerCase();
  if (/^\.(avif|bmp|gif|jpe?g|png|svg|tiff?|webp)$/i.test(fileExtension)) return fileExtension;

  const extensionsByType = {
    'image/avif': '.avif',
    'image/bmp': '.bmp',
    'image/gif': '.gif',
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/svg+xml': '.svg',
    'image/tiff': '.tiff',
    'image/webp': '.webp'
  };
  return extensionsByType[String(contentType || '').split(';')[0].toLowerCase()] || '.img';
}

function sanitizeAssetName(name) {
  return sanitizeName(name)
    .replace(/[()[\]#%]/g, '-')
    .replace(/\.+/g, '.') || 'imagem';
}

function createUniqueAssetName(fileName, usedNames, fallbackIndex) {
  const originalName = sanitizeAssetName(fileName);
  const extension = imageExtension(originalName);
  const baseName = path.basename(originalName, extension) || `imagem-${fallbackIndex}`;
  const candidate = `${baseName}${extension}`;

  // Salva com o mesmo nome (sem sufixo), permitindo sobrescrita
  usedNames.add(candidate.toLowerCase());
  return candidate;
}

function isImagePayload(contentType, url) {
  const normalizedType = String(contentType || '').split(';')[0].toLowerCase();
  if (normalizedType.startsWith('image/')) return true;
  if (normalizedType && normalizedType !== 'application/octet-stream') return false;
  return /\.(avif|bmp|gif|jpe?g|png|svg|tiff?|webp)(?:$|[?#])/i.test(url);
}

function toMarkdownImagePath(targetDir, imagePath) {
  const relativePath = path.relative(targetDir, imagePath).split(path.sep).join('/');
  return encodeURI(relativePath).replace(/#/g, '%23').replace(/\?/g, '%3F');
}

function getAttachmentDownloadUrl(attachment) {
  const downloadPath = attachment?._links?.download;
  if (downloadPath) {
    const url = new URL(resolveConfluenceUrl(downloadPath));
    // Sem este parâmetro, anexos de páginas arquivadas respondem 404.
    if (attachment.status === 'archived') url.searchParams.set('status', 'archived');
    return url.toString();
  }

  if (!attachment?.id || !attachment?.title) return null;
  return `${CONFLUENCE_URL}/download/attachments/${attachment.id}/${encodeURIComponent(attachment.title)}`;
}

function resolvePdfUrl(url) {
  if (!url) return null;
  return new URL(url, `${CONFLUENCE_URL}/`).toString();
}

async function downloadPdf(url, destinationPath) {
  const parsedUrl = new URL(url);
  if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
    throw new Error(`protocolo não suportado: ${parsedUrl.protocol}`);
  }

  const confluenceHost = new URL(CONFLUENCE_URL).host;
  const client = parsedUrl.host === confluenceHost ? axiosInstance : anonymousAxiosInstance;
  const response = await requestWithRetry({
    method: 'get',
    url,
    responseType: 'arraybuffer'
  }, client);

  const contentType = response.headers['content-type'];
  const normalizedType = String(contentType || '').split(';')[0].toLowerCase();
  
  if (normalizedType !== 'application/pdf' && !/\.pdf($|[?#])/i.test(url)) {
    throw new Error(`resposta não é um PDF (${contentType || 'tipo desconhecido'})`);
  }

  await fs.mkdir(path.dirname(destinationPath), { recursive: true });
  await fs.writeFile(destinationPath, response.data);
  return contentType;
}

function resolveImageUrl(url) {
  if (!url) return null;
  return new URL(url, `${CONFLUENCE_URL}/`).toString();
}

async function downloadImage(url, destinationPath) {
  const parsedUrl = new URL(url);
  if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
    throw new Error(`protocolo de imagem não suportado: ${parsedUrl.protocol}`);
  }

  const confluenceHost = new URL(CONFLUENCE_URL).host;
  const client = parsedUrl.host === confluenceHost ? axiosInstance : anonymousAxiosInstance;
  const response = await requestWithRetry({
    method: 'get',
    url,
    responseType: 'arraybuffer'
  }, client);

  const contentType = response.headers['content-type'];
  if (!isImagePayload(contentType, url)) {
    throw new Error(`resposta não é uma imagem (${contentType || 'tipo desconhecido'})`);
  }

  await fs.mkdir(path.dirname(destinationPath), { recursive: true });
  await fs.writeFile(destinationPath, response.data);
  return contentType;
}

function parseApiVersion(title) {
  const matches = [...String(title || '').matchAll(API_VERSION_PATTERN)];
  if (matches.length === 0) return null;

  // Uma versão prefixada com "v" é preferida para evitar confundir números
  // de datas ou identificadores com a versão funcional da API.
  const versionMatch = matches.find((match) => match[1]) || matches[matches.length - 1];
  const versionText = versionMatch[1] || versionMatch[2];
  const preRelease = (versionMatch[3] || '').toLowerCase();
  const parts = versionText.split('.').map(Number);

  return {
    parts: [parts[0] || 0, parts[1] || 0, parts[2] || 0, parts[3] || 0],
    preRelease,
    text: preRelease ? `${versionText}-${preRelease}` : versionText
  };
}

// Converte "rc5.2", "beta1" etc. em um vetor comparável [tipo, n1, n2, ...].
// Um pré-release é sempre "menor" que a release final de mesma versão.
function preReleaseRank(preRelease) {
  // Um número alto porém finito garante que a release final vença qualquer
  // pré-release, sem introduzir Infinity nas comparações.
  if (!preRelease) return [Number.MAX_SAFE_INTEGER];

  const order = { alpha: 1, beta: 2, rc: 3 };
  const match = preRelease.match(/^([a-z]+)?(.*)$/);
  const label = match?.[1] || '';
  const numbers = (match?.[2] || '')
    .split('.')
    .filter(Boolean)
    .map(Number);

  return [order[label] || 0, ...numbers];
}

function compareVersions(left, right) {
  const leftParts = left.parts || left;
  const rightParts = right.parts || right;

  const length = Math.max(leftParts.length, rightParts.length);
  for (let index = 0; index < length; index += 1) {
    const diff = (leftParts[index] || 0) - (rightParts[index] || 0);
    if (diff !== 0) return diff;
  }

  // Mesma versão numérica: compara pré-release (final vence).
  if (left.parts && right.parts) {
    const leftRank = preReleaseRank(left.preRelease);
    const rightRank = preReleaseRank(right.preRelease);
    const rankLength = Math.max(leftRank.length, rightRank.length);
    for (let index = 0; index < rankLength; index += 1) {
      const diff = (leftRank[index] || 0) - (rightRank[index] || 0);
      if (diff !== 0) return diff;
    }
  }

  return 0;
}

function isChangelog(page) {
  return CHANGELOG_PATTERN.test(String(page?.title || ''));
}

// Identifica o "tipo" de sub-página (Informações Técnicas / Gerais) para não
// misturar documentos diferentes de uma mesma API sob a mesma chave.
function detectSection(title) {
  const normalized = String(title || '').toLowerCase();
  if (/informaç[õo]es\s+t[ée]cnicas/.test(normalized)) return 'tecnicas';
  if (/informaç[õo]es\s+gerais/.test(normalized)) return 'gerais';
  return 'principal';
}

// Nome do contexto/API sem a versão e sem o rótulo de seção — usado como pasta.
function extractContext(title) {
  return String(title || '')
    .replace(API_VERSION_PATTERN, ' ')
    .replace(/informaç[õo]es\s+t[ée]cnicas/gi, ' ')
    .replace(/informaç[õo]es\s+gerais/gi, ' ')
    .replace(/[-–]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeApiKey(title) {
  return `${detectSection(title)}::${extractContext(title)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()}`;
}

function comparePageRevisions(left, right) {
  const leftRevision = Number(left.page.version?.number || 0);
  const rightRevision = Number(right.page.version?.number || 0);

  if (leftRevision !== rightRevision) return leftRevision - rightRevision;

  const leftDate = String(left.page.version?.when || '');
  const rightDate = String(right.page.version?.when || '');
  if (leftDate !== rightDate) return leftDate.localeCompare(rightDate);

  return String(left.page.id || '').localeCompare(String(right.page.id || ''));
}

// Agrupa as páginas por API. Para cada API, marca a versão mais recente como
// "latest" e as demais como "old". Páginas sem versão e changelogs são mantidas.
function classifyPages(pages) {
  const changelogs = [];
  const unversionedPages = [];
  const groups = new Map(); // key -> { latest, older: [] }

  for (const page of pages) {
    if (isChangelog(page)) {
      changelogs.push(page);
      continue;
    }

    const version = parseApiVersion(page.title);
    if (!version) {
      unversionedPages.push(page);
      continue;
    }

    const key = normalizeApiKey(page.title);
    const context = extractContext(page.title) || 'sem-contexto';
    const candidate = { page, key, context, version };
    const group = groups.get(key);

    if (!group) {
      groups.set(key, { latest: candidate, older: [] });
      continue;
    }

    const versionComparison = compareVersions(version, group.latest.version);
    const isNewer = versionComparison > 0
      || (versionComparison === 0 && comparePageRevisions(candidate, group.latest) > 0);

    if (isNewer) {
      group.older.push(group.latest);
      group.latest = candidate;
    } else {
      group.older.push(candidate);
    }
  }

  return { changelogs, unversionedPages, groups };
}

function sanitizeName(name) {
  return String(name || '')
    .replace(/[\/\\:*?"<>|]/g, '-')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 150) || 'sem-nome';
}

function extractImageReferences(htmlContent) {
  const references = [];
  const imagePattern = /<ac:image\b([^>]*)>([\s\S]*?)<\/ac:image\s*>|<img\b([^>]*)>/gi;
  let match;

  while ((match = imagePattern.exec(htmlContent)) !== null) {
    const attributes = match[1] || match[3] || '';
    const imageBody = match[2] || '';
    const attachmentMatch = imageBody.match(/<ri:attachment\b[^>]*\bri:filename\s*=\s*["']([^"']+)["'][^>]*\/?\s*>/i);
    const externalUrlMatch = imageBody.match(/<ri:url\b[^>]*\bri:value\s*=\s*["']([^"']+)["'][^>]*\/?\s*>/i);
    const url = getHtmlAttribute(attributes, 'src')
      || decodeHtmlAttribute(externalUrlMatch?.[1]);
    const alt = getHtmlAttribute(attributes, 'alt')
      || getHtmlAttribute(attributes, 'title')
      || stripHtml(imageBody.match(/<ac:caption\b[^>]*>([\s\S]*?)<\/ac:caption\s*>/i)?.[1]);

    references.push({
      original: match[0],
      attachmentName: decodeHtmlAttribute(attachmentMatch?.[1]),
      url,
      alt
    });
  }

  return references;
}

async function prepareImages(page, targetDir) {
  const htmlContent = page.body?.storage?.value || '';
  const references = extractImageReferences(htmlContent);
  if (references.length === 0) return htmlContent;

  const imagesDir = path.join(targetDir, 'images');
  const hasAttachments = references.some((reference) => reference.attachmentName);
  let attachments = [];
  if (hasAttachments) {
    try {
      attachments = await fetchPageAttachments(page.id);
    } catch (error) {
      console.warn(`   ⚠️  Anexos não consultados (mantendo URLs): ${error.message}`);
    }
  }
  const attachmentsByName = new Map(
    attachments
      .filter(isImageAttachment)
      .map((attachment) => [String(attachment.title || '').toLowerCase(), attachment])
  );
  const usedNames = new Set();
  const imageDownloads = new Map();

  const replacements = await mapWithConcurrency(
    references,
    IMAGE_FETCH_CONCURRENCY,
    async (reference, index) => {
      const attachment = reference.attachmentName
        ? attachmentsByName.get(reference.attachmentName.toLowerCase())
        : null;
      let remoteUrl;
      try {
        remoteUrl = attachment
          ? getAttachmentDownloadUrl(attachment)
          : resolveImageUrl(reference.url);
      } catch (error) {
        console.warn(`   ⚠️  URL de imagem inválida (mantendo referência): ${error.message}`);
        return { reference, replacement: reference.original };
      }

      if (!remoteUrl) return { reference, replacement: reference.original };

      const remoteName = attachment?.title
        || reference.attachmentName
        || (() => {
          try {
            return path.basename(new URL(remoteUrl).pathname);
          } catch {
            return `imagem-${index + 1}.img`;
          }
        })();
      let imageDownload = imageDownloads.get(remoteUrl);
      if (!imageDownload) {
        const localName = createUniqueAssetName(remoteName, usedNames, index + 1);
        const destinationPath = path.join(imagesDir, localName);
        imageDownload = downloadImage(remoteUrl, destinationPath).then(async (contentType) => {
          const contentExtension = imageExtension(localName, contentType);
          if (contentExtension !== path.extname(localName).toLowerCase()) {
            const correctedName = `${path.basename(localName, path.extname(localName))}${contentExtension}`;
            const correctedPath = path.join(imagesDir, correctedName);
            await fs.rename(destinationPath, correctedPath);
            console.log(`   🖼️  Imagem salva: "${correctedName}"`);
            return correctedName;
          }

          console.log(`   🖼️  Imagem salva: "${localName}"`);
          return localName;
        });
        imageDownloads.set(remoteUrl, imageDownload);
      }

      try {
        const localName = await imageDownload;
        const alt = reference.alt || remoteName;
        const markdownPath = toMarkdownImagePath(targetDir, path.join(imagesDir, localName));
        return {
          reference,
          replacement: `<img src="${markdownPath}" alt="${alt.replace(/"/g, '&quot;')}">`
        };
      } catch (error) {
        console.warn(`   ⚠️  Imagem não baixada (mantendo URL): ${remoteUrl} — ${error.message}`);
        const alt = reference.alt || remoteName;
        return {
          reference,
          replacement: `<img src="${remoteUrl}" alt="${alt.replace(/"/g, '&quot;')}">`
        };
      }
    }
  );

  let preparedHtml = '';
  let cursor = 0;
  for (const { reference, replacement } of replacements) {
    const imageIndex = htmlContent.indexOf(reference.original, cursor);
    if (imageIndex === -1) continue;

    preparedHtml += htmlContent.slice(cursor, imageIndex) + replacement;
    cursor = imageIndex + reference.original.length;
  }

  return preparedHtml + htmlContent.slice(cursor);
}

function convertBodyToMarkdown(page, htmlContent = page.body?.storage?.value || '') {
  return turndownService.turndown(htmlContent).trim();
}

// Algumas páginas do Confluence têm apenas uma macro (ex.: include/children),
// cujo corpo é convertido para algo trivial como "true"/"false" ou fica vazio.
// Não vale salvar esses arquivos, então detectamos e ignoramos.
function hasMeaningfulContent(bodyMarkdown) {
  const cleaned = bodyMarkdown
    // remove tokens residuais de macros vazias
    .replace(/\b(true|false)\b/gi, '')
    // remove marcadores de lista/tabela vazios e espaços
    .replace(/[|>*_\-#\s]/g, '')
    .trim();

  return cleaned.length >= MIN_CONTENT_LENGTH;
}

function getMarkdownContent(page, bodyMarkdown) {
  const body = bodyMarkdown ?? convertBodyToMarkdown(page);
  return `# ${page.title}\n\n${body}\n`;
}

function extractPdfReferences(htmlContent) {
  const references = [];
  // Padrões para diferentes tipos de referência a PDFs no Confluence
  const patterns = [
    // Macro ri:attachment com arquivo PDF
    /<ri:attachment\b[^>]*\bri:filename\s*=\s*["']([^"']+\.pdf)["'][^>]*\/?>\s*<\/ri:attachment>?/gi,
    // Link direto para PDF
    /<a\b[^>]*\bhref\s*=\s*["']([^"']*\.pdf[^"']*)["'][^>]*>([^<]*)<\/a>/gi,
    // Link de download do Confluence
    /<a\b[^>]*\bhref\s*=\s*["'](\/download\/[^"']*\.pdf[^"']*)["'][^>]*>/gi,
  ];

  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(htmlContent)) !== null) {
      const url = match[1] || match[0];
      const text = match[2] || '';
      if (url && /\.pdf($|[?#])/i.test(url)) {
        references.push({
          original: match[0],
          url: decodeHtmlAttribute(url),
          text: stripHtml(text)
        });
      }
    }
  }

  return references;
}

async function downloadPdfsFromPage(page, targetDir) {
  const htmlContent = page.body?.storage?.value || '';
  const pdfReferences = extractPdfReferences(htmlContent);
  
  if (pdfReferences.length === 0) {
    return { downloaded: [], htmlContent };
  }

  const pdfsDir = path.join(targetDir, PDF_DIR_NAME);
  const downloaded = [];
  const usedNames = new Set();

  // Busca anexos PDF da página
  let attachments = [];
  try {
    attachments = await fetchPageAttachments(page.id);
  } catch (error) {
    console.warn(`   ⚠️  Anexos não consultados para PDFs: ${error.message}`);
  }

  const pdfAttachments = attachments.filter(isPdfAttachment);
  const attachmentsByName = new Map(
    pdfAttachments.map(att => [String(att.title || '').toLowerCase(), att])
  );

  for (const ref of pdfReferences) {
    try {
      // Tenta primeiro como anexo
      const attachment = attachmentsByName.get(path.basename(ref.url).toLowerCase());
      const downloadUrl = attachment
        ? getAttachmentDownloadUrl(attachment)
        : resolvePdfUrl(ref.url);

      if (!downloadUrl) continue;

      const pdfName = attachment?.title || path.basename(new URL(downloadUrl).pathname) || 'documento.pdf';
      const sanitizedPdfName = sanitizeAssetName(pdfName, usedNames, downloaded.length + 1);
      const destinationPath = path.join(pdfsDir, sanitizedPdfName);

      await downloadPdf(downloadUrl, destinationPath);
      
      downloaded.push({
        name: sanitizedPdfName,
        path: destinationPath,
        originalUrl: ref.url
      });
      
      console.log(`   📄 PDF salvo: "${sanitizedPdfName}"`);
    } catch (error) {
      console.warn(`   ⚠️  PDF não baixado: ${ref.url} — ${error.message}`);
    }
  }

  return { downloaded, htmlContent };
}

async function writeMarkdown(page, targetDir) {
  // Primeiro, baixa PDFs se houver
  const { downloaded: downloadedPdfs } = await downloadPdfsFromPage(page, targetDir);
  
  const preparedHtml = await prepareImages(page, targetDir);
  const bodyMarkdown = convertBodyToMarkdown(page, preparedHtml);

  if (!hasMeaningfulContent(bodyMarkdown)) {
    // Página sem conteúdo útil (só macro/placeholder): não salva.
    // Mas se houver PDFs baixados, cria um arquivo com links
    if (downloadedPdfs.length > 0) {
      await fs.mkdir(targetDir, { recursive: true });
      const pdfsDir = path.join(targetDir, PDF_DIR_NAME);
      
      let pdfLinksContent = `# ${page.title}\n\n## PDFs Disponíveis\n\n`;
      for (const pdf of downloadedPdfs) {
        const relativePath = path.relative(targetDir, pdf.path).split(path.sep).join('/');
        pdfLinksContent += `- [${pdf.name}](${relativePath})\n`;
      }
      
      const filePath = path.join(targetDir, `${sanitizeName(page.title)}.md`);
      await fs.writeFile(filePath, pdfLinksContent, 'utf-8');
      return { skipped: false, filePath, hasPdfs: true };
    }
    
    return { skipped: true };
  }

  await fs.mkdir(targetDir, { recursive: true });
  const filePath = path.join(targetDir, `${sanitizeName(page.title)}.md`);
  await fs.writeFile(filePath, getMarkdownContent(page, bodyMarkdown), 'utf-8');
  return { skipped: false, filePath, hasPdfs: downloadedPdfs.length > 0 };
}

async function main() {
  try {
    await fs.mkdir(OUTPUT_DIR, { recursive: true });

    const pages = await getAllPages(SPACE_KEY);
    console.log(`📄 Total de páginas encontradas: ${pages.length}`);

    if (pages.length === 0) {
      console.log('⚠️ Nenhuma página encontrada.');
      return;
    }

    const { changelogs, unversionedPages, groups } = classifyPages(pages);

    // Monta a lista final de itens a exportar, cada um com seu destino.
    const items = [];

    for (const page of changelogs) {
      items.push({ page, dir: path.join(OUTPUT_DIR, '_changelogs') });
    }

    for (const page of unversionedPages) {
      items.push({ page, dir: path.join(OUTPUT_DIR, '_geral') });
    }

    for (const group of groups.values()) {
      const contextDir = path.join(OUTPUT_DIR, sanitizeName(group.latest.context));
      // Versão mais nova fica na raiz da pasta do contexto.
      items.push({ page: group.latest.page, dir: contextDir });
      // Versões antigas vão para <contexto>/old.
      for (const older of group.older) {
        items.push({ page: older.page, dir: path.join(contextDir, OLD_DIR_NAME) });
      }
    }

    const totalOld = [...groups.values()].reduce((sum, g) => sum + g.older.length, 0);
    console.log(
      `📌 Exportando ${items.length} páginas: `
      + `${groups.size} APIs (versão mais recente na raiz), `
      + `${totalOld} versões antigas em "${OLD_DIR_NAME}/", `
      + `${changelogs.length} changelogs e `
      + `${unversionedPages.length} páginas sem versão.`
    );

    let saved = 0;
    let skipped = 0;
    let processed = 0;
    let pdfsDownloaded = 0;
    
    await mapWithConcurrency(items, FETCH_CONCURRENCY, async (item) => {
      try {
        const fullPage = await fetchPageBody(item.page.id);
        const result = await writeMarkdown(fullPage, item.dir);
        processed += 1;
        if (result.skipped) {
          skipped += 1;
          console.log(`   ⏭️  Ignorada (sem conteúdo): "${item.page.title}"`);
        } else {
          saved += 1;
          if (result.hasPdfs) {
            pdfsDownloaded += 1;
          }
        }
        if (processed % 25 === 0 || processed === items.length) {
          console.log(`   ✅ ${saved} salvas / ${skipped} ignoradas / ${pdfsDownloaded} com PDFs (${processed}/${items.length})...`);
        }
        return result;
      } catch (error) {
        processed += 1;
        console.error(`   ❌ Falha ao baixar "${item.page.title}" (ID ${item.page.id}): ${error.message}`);
        return null;
      }
    });

    console.log(
      `🎉 Exportação concluída! ${saved} páginas salvas e ${skipped} ignoradas por não terem conteúdo suficiente. `
      + `${pdfsDownloaded} páginas com PDFs baixados. Arquivos organizados por contexto em "${OUTPUT_DIR}".`
    );
  } catch (error) {
    console.error('❌ Falha no processo:', error.message);
    process.exitCode = 1;
  }
}

export {
  compareVersions,
  normalizeApiKey,
  parseApiVersion,
  extractContext,
  detectSection,
  classifyPages,
  hasMeaningfulContent,
  isPdfAttachment,
  extractPdfReferences
};

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main();
}
