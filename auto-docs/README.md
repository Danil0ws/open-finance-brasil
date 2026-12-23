# Auto-Docs — Pipeline de Coleta e Consolidação

Pipeline automatizado responsável por coletar, consolidar e processar a documentação do **Open Finance Brasil** e publicar os dados gerados na branch `main` via GitHub Actions.

> Esta pasta vive exclusivamente na branch **`automatic`**. Os dados consolidados (`data/*`) são sincronizados automaticamente para a raiz da branch **`main`**, mantendo a skill leve e livre de código de automação.

---

## Visão geral da arquitetura

```mermaid
flowchart TD
    subgraph Sources["Fontes oficiais"]
        S1["Confluence (espaço OF)"]
        S2["Banco Central (BCB) & informes"]
        S3["GitLab Conformance Suite"]
        S4["OpenBanking-Brasil/all-services-repo"]
        S5["Diretório de Participantes (OIDC)"]
        S6["YouTube workshops (yt/subtitles)"]
    end

    subgraph Collect["Fase 1: Coleta"]
        M1["add/"]
        M2["bcb/"]
        M3["certification/"]
        M4["swagger/"]
        M5["participants/"]
    end

    S1 --> M1
    S2 --> M2
    S3 --> M3
    S4 --> M4
    S5 --> M5

    M1 --> C["Fase 2: Consolidação\nscripts/run.js"]
    M2 --> C
    M3 --> C
    M4 --> C
    S6 --> C
    M5 --> D["data/participants/"]
    C --> D2["data/references/"]

    D --> P["Fase 3: Processamento\nindex + map/remap/update links"]
    D2 --> P
    P --> Z["Fase 4: Compactação\ndata-YYYY-MM-DD.zip"]
    P --> G["GitHub Actions\nrsync sem --delete → branch main"]
```

---

## Estrutura de módulos

| Pasta / Arquivo | Responsabilidade | Saída gerada |
|---|---|---|
| `add/` | Baixa páginas do Portal do Desenvolvedor (Confluence espaço `OF`) e converte para Markdown (turndown). Scripts Python auxiliares (`img_to_markdown.py`, `pdf_to_markdown.py`) | `add/openfinance_markdown/` |
| `bcb/` | Coleta normativos (Resoluções e Instruções Normativas BCB), feed RSS e informes. Scripts Python em `bcb/src/` convertem para Markdown e OCR | `bcb/files/` e `bcb/markdown/` |
| `certification/` | Scraper da API REST do GitLab (`scraper-simples.js`) para work items e wikis da Conformance Suite (veja [certification/README.md](certification/README.md)) | `certification/data-simple/` |
| `swagger/` | Clona/atualiza `OpenBanking-Brasil/all-services-repo`, parseia YAML/JSON OpenAPI e gera Markdown, `llms.txt` e `llms-full.txt` | `swagger/all-services-repo/` e `swagger/docs/` |
| `participants/` | Consulta `https://data.directory.openbankingbrasil.org.br/participants` e baixa `/.well-known/openid-configuration` de cada servidor de autorização (JSON + Markdown) | `data/participants/` |
| `yt/` | Utilitários (`fetch_youtube_subtitles.sh`, `subtitles_to_markdown.sh`, `urls.txt`) e 19 transcrições Markdown já versionadas | `yt/subtitles/` |
| `scripts/` | Orquestradores shell/Node para cada fase (veja [scripts/README.md](scripts/README.md)) | `data/references/`, `data/link-mapping/` |
| `data/` | Diretório consolidado final (ignorado no git; apenas `.gitkeep` é versionado) | Consolidado para `main` / zip |

---

## Pré-requisitos

- **Node.js** 18+ (recomendado **22**, mesmo utilizado no GitHub Actions; `fetch` nativo e `AbortSignal.timeout` são usados em `participants/index.js` e `certification/scraper-simples.js`)
- **npm** (cada módulo com dependências faz `npm install` automático no seu script `run-*.sh`)
- **Python 3** (opcional para `run-add-python.sh` e `run-bcb-python.sh`; CI usa **3.12**)
- **Git** (para o módulo `swagger` clonar/atualizar `all-services-repo`)
- **`zip`** (para a Fase 4 de compactação em `run-all.sh`)
- **`rsync`** (usado pelo workflow do GitHub Actions para sincronizar com a `main`)

---

## Scripts `npm` disponíveis

Executados dentro de `auto-docs/`:

| Comando | Script | Descrição |
|---|---|---|
| `npm run all` | `./scripts/run-all.sh` | Executa todas as 4 fases em sequência (coleta → consolidação → processamento → zip) |
| `npm run add` | `./scripts/run-add.sh` | Coleta páginas do Confluence (espaço `OF`) |
| `npm run add:python` | `./scripts/run-add-python.sh` | Conversão auxiliar de imagens/PDFs do módulo `add` |
| `npm run bcb` | `./scripts/run-bcb.sh` | Coleta dados do BCB, feed RSS e informes |
| `npm run bcb:python` | `./scripts/run-bcb-python.sh` | Converte arquivos baixados em `bcb/files/` para `bcb/markdown/` |
| `npm run certification` | `./scripts/run-certification.sh` | Coleta `work-items` do GitLab (padrão) |
| `npm run certification:work-items` | `./scripts/run-certification.sh work-items` | Coleta `work-items` do GitLab |
| `npm run certification:wikis` | `./scripts/run-certification.sh wikis` | Coleta `wikis` do GitLab |
| `npm run swagger` | `./scripts/run-swagger.sh` | Clona/atualiza `all-services-repo` e gera documentação OpenAPI |
| `npm run participants` | `node participants/index.js` | Coleta diretório de participantes e `openid-configuration` |
| `npm run copy` | `node scripts/run.js` | Copia saídas dos módulos para `data/references/` (com sanitização de nomes compatível com OneDrive/Windows) |
| `npm run generate-index` | `./scripts/run-generate-index.sh` | Gera `data/references/INDEX.md` |
| `npm run map-links` | `./scripts/run-map-external-links.sh` | Mapeia links externos e internos em JSON/MD/CSV |
| `npm run remap-links` | `./scripts/run-remap-links.sh` | Remapeia URLs externas para caminhos locais |
| `npm run update-links` | `./scripts/run-update-links.sh` | Atualiza links nos arquivos Markdown com base no mapeamento |

---

## Como executar localmente

```bash
git checkout automatic
cd auto-docs

# Pipeline completo
npm run all

# Ou apenas módulos específicos
npm run swagger
npm run participants
npm run copy
npm run generate-index
```

### Comportamento em ambiente de CI (`CI=true`)

- `scripts/run-copy_skills.sh` detecta `CI=true` ou `GITHUB_ACTIONS=true` e **pula** `copy_skills.js` (que copia para diretórios locais do macOS/OneDrive).
- `scripts/run-all.sh` continua executando os módulos subsequentes mesmo se um coletor individual falhar, mas lista as falhas e termina com código `1`.

---

## Variáveis de ambiente (opcionais)

O workflow no GitHub Actions usa apenas o secret `GITLAB_TOKEN`. Para execução local com autenticação adicional, use arquivos `.env` locais (já ignorados pelo git):

| Variável | Módulo | Obrigatoriedade | Observação |
|---|---|---|---|
| `CONFLUENCE_USERNAME` | `add` | Opcional | Espaço `OF` é público; necessário apenas para espaços privados |
| `CONFLUENCE_API_TOKEN` | `add` | Opcional | Usado junto com `CONFLUENCE_USERNAME` |
| `GITLAB_TOKEN` | `certification` | Obrigatória para o scraper GitLab | Sem ela, `scraper-simples.js` encerra com código `1` (`run-all.sh` prossegue e termina com erro) |
| `DEBUG` | `certification` | Opcional | Ativa logs detalhados (`DEBUG=1`) |

> **Segurança:** nunca commite arquivos `.env` nem tokens reais em exemplos ou READMEs. O `.gitignore` de `auto-docs/`, `add/` e `certification/` já bloqueia `.env`.

---

## Integração com GitHub Actions

O workflow `.github/workflows/auto-docs.yml` reside na branch padrão **`main`** (exigência do GitHub para agendamento `schedule`):

- **Frequência:** diária às `06:00 UTC` (`03:00 BRT`) + disparo manual via `workflow_dispatch`.
- **Concorrência:** grupo `auto-docs-sync` (`cancel-in-progress: false`).
- **Timeout:** `90` minutos.
- **Execução:** faz checkout de `main` e `automatic`, instala Node.js 22, Python 3.12, `zip` e `rsync`, e executa `npm run all` em `automatic-repo/auto-docs` com `CI=true`.
- **Publicação:** sincroniza o conteúdo de `auto-docs/data/` para a raiz de `main` via `rsync -a --exclude='.DS_Store'` (**sem `--delete`**), preservando `SKILL.md`, `AGENTS.md`, `README.md`, `.github/` e diretórios já existentes na `main`.
- **Commit:** cria commit como `github-actions[bot]` apenas quando houver alterações detectadas.

---

## Mapeamento de cópia (`scripts/run.js`)

| Origem (relativo a `auto-docs/`) | Destino (relativo a `auto-docs/`) |
|---|---|
| `swagger/docs` | `data/references/openapi` |
| `swagger/all-services-repo` | `data/references/openapi` |
| `bcb/markdown` | `data/references` |
| `add/openfinance_markdown` | `data/references/guides` |
| `certification/data-simple` | `data/references/certification` |
| `yt/subtitles` | `data/references/subtitles` |

Extensões ignoradas na consolidação: `.png`, `.jpg`, `.jpeg`, `.gif`, `.svg`, `.webp`, `.pdf`, `.json`.
Caminhos ignorados: `.git`, `.gitignore`, `node_modules`, `.DS_Store`, `.env`, `.venv`, `.gitkeep`, `UI`.

---

## Pontos de atenção e limitações conhecidas

1. **Módulo `certification` sem `GITLAB_TOKEN`:** `run-certification.sh` registra erro, `run-all.sh` prossegue e o job termina vermelho depois de publicar o restante. Os arquivos existentes de `references/certification/` na `main` permanecem intactos.
2. **Módulo `certification` (wikis):** `run-all.sh` chama `run-certification.sh` sem argumento, o que executa apenas `work-items`. Para baixar wikis manualmente, rode `npm run certification:wikis`.
3. **Módulo `bcb` (Markdown):** `run-all.sh` executa `run-bcb.sh` (salva em `bcb/files/`) e `run-bcb-python.sh` (gera `bcb/markdown/`). O OCR de imagens só roda se `pytesseract` e `Pillow` estiverem instalados.
4. **Módulo `swagger`:** o bug em `scripts/run-swagger.sh` (que rodava `node index.js` na raiz em vez de `swagger/`) foi corrigido para executar corretamente `swagger/index.js`.
5. **Módulo `yt`:** `run-all.sh` não baixa novas legendas; ele consolida os 19 arquivos já presentes em `yt/subtitles/`. Para atualizar legendas manualmente, use `yt/fetch_youtube_subtitles.sh` e `yt/subtitles_to_markdown.sh`.

---

## Troubleshooting

- **`Permission denied` ao rodar `.sh`:** rode `chmod +x scripts/*.sh`.
- **Erro em `swagger` ao clonar `all-services-repo`:** verifique acesso ao GitHub e se `swagger/all-services-repo/` não ficou corrompido entre execuções.
- **Erro `zip: command not found`:** instale o pacote `zip` (`brew install zip` no macOS ou `sudo apt-get install zip` no Linux).
- **Arquivos locais extras após rodar `npm run all`:** `data/*`, `data-*.zip`, `bcb/files/*`, `bcb/markdown/*`, `certification/data-simple/*`, `swagger/all-services-repo/*` e `swagger/docs/` já estão ignorados em `auto-docs/.gitignore`.
