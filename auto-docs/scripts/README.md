# Scripts de Automação — Auto-Docs

Esta pasta contém os scripts shell e Node.js que executam cada módulo de `auto-docs/` de forma individual ou sequencial.

Para visão geral da arquitetura, variáveis de ambiente e integração com GitHub Actions, veja também [../README.md](../README.md).

---

## Estrutura dos Scripts

### Fase 1 — Coleta de Dados

| Script | Módulo | Descrição |
|---|---|---|
| `run-add.sh` | ADD | Baixa páginas públicas do Confluence (espaço `OF`) e converte para Markdown |
| `run-add-python.sh` | ADD | Scripts Python auxiliares (conversão de imagens/PDF para Markdown) |
| `run-bcb.sh` | BCB | Coleta normativos, feed RSS e informes do Open Finance |
| `run-bcb-python.sh` | BCB | Converte arquivos coletados em `bcb/files/` para Markdown em `bcb/markdown/` |
| `run-certification.sh` | Certification | Coleta `work-items` (padrão) ou `wikis` da API REST do GitLab (requer `GITLAB_TOKEN`) |
| `run-swagger.sh` | Swagger | Executa `swagger/index.js` dentro de `swagger/`, clona/atualiza `all-services-repo` e gera Markdown + `llms.txt` |
| `run-participants.sh` | Participants | Coleta diretório de participantes e `/.well-known/openid-configuration` de cada servidor de autorização |

### Fase 2 — Consolidação

| Script | Descrição |
|---|---|
| `run.js` | Copia saídas dos módulos (incluindo `yt/subtitles/`) para `data/references/`, filtrando extensões não-Markdown e sanitizando nomes para compatibilidade com OneDrive/Windows |

### Fase 3 — Processamento e Distribuição

| Script | Node script | Descrição |
|---|---|---|
| `run-generate-index.sh` | `generate-index.js` | Gera `data/references/INDEX.md` |
| `run-map-external-links.sh` | `map-external-links.js` | Mapeia links externos e internos em JSON, MD e CSV |
| `run-remap-links.sh` | `remap-links.js` | Remapeia URLs externas para caminhos locais |
| `run-update-links.sh` | `update-links-from-mapping.js` | Atualiza links nos arquivos Markdown com base no mapeamento |
| `run-copy_skills.sh` | `copy_skills.js` | Copia `data/` para pastas locais do macOS/OneDrive (**ignorado automaticamente** quando `CI=true` ou `GITHUB_ACTIONS=true`) |

### Orquestrador Principal

| Script | Descrição |
|---|---|
| `run-all.sh` | Executa as Fases 1 → 4 em sequência (coleta, consolidação, processamento e geração de `data-YYYY-MM-DD.zip`) |

---

## Fluxo de Execução do `run-all.sh`

```text
┌────────────────────────────────────────────────────────────────────┐
│                          run-all.sh                                │
├────────────────────────────────────────────────────────────────────┤
│  FASE 1: COLETA DE DADOS (falhas individuais usam `|| true`)       │
│  ├── 1. run-add.sh            → Confluence OF → Markdown           │
│  ├── 2. run-bcb.sh            → BCB → Normativos + Feed + Informes │
│  ├── 3. run-certification.sh  → GitLab → Work Items (padrão)       │
│  ├── 4. run-swagger.sh        → OpenAPI → Markdown + llms.txt      │
│  └── 5. run-participants.sh   → Diretório + openid-configuration   │
├────────────────────────────────────────────────────────────────────┤
│  FASE 2: CONSOLIDAÇÃO (falha encerra o script)                     │
│  └── node scripts/run.js      → Copia módulos + yt/ → data/        │
├────────────────────────────────────────────────────────────────────┤
│  FASE 3: PROCESSAMENTO (falhas individuais usam `|| true`)         │
│  ├── run-generate-index.sh    → Gera data/references/INDEX.md      │
│  ├── run-map-external-links.sh → Mapeia links em JSON/MD/CSV       │
│  ├── run-remap-links.sh       → Remapeia URLs para paths locais    │
│  ├── run-update-links.sh      → Atualiza links nos Markdowns       │
│  └── run-copy_skills.sh       → Copia local (pulado se CI=true)    │
├────────────────────────────────────────────────────────────────────┤
│  FASE 4: COMPACTAÇÃO                                               │
│  └── zip -r -q data-YYYY-MM-DD.zip data -x "*.DS_Store"            │
└────────────────────────────────────────────────────────────────────┘
```

---

## Uso Individual

Execute a partir de `auto-docs/`:

```bash
# Coleta
./scripts/run-add.sh
./scripts/run-bcb.sh
./scripts/run-bcb-python.sh
./scripts/run-certification.sh work-items
./scripts/run-certification.sh wikis
./scripts/run-swagger.sh
./scripts/run-participants.sh

# Consolidação
node scripts/run.js

# Processamento
./scripts/run-generate-index.sh
./scripts/run-map-external-links.sh
./scripts/run-remap-links.sh
./scripts/run-update-links.sh
```

Ou via `npm` (em `auto-docs/`):

```bash
npm run all
npm run add
npm run add:python
npm run bcb
npm run bcb:python
npm run certification
npm run certification:work-items
npm run certification:wikis
npm run swagger
npm run participants
npm run copy
npm run generate-index
npm run map-links
npm run remap-links
npm run update-links
```

---

## Saídas dos Módulos

### Coleta

| Módulo | Diretório de saída | Formato |
|---|---|---|
| ADD | `add/openfinance_markdown/` | Markdown + imagens + PDFs |
| BCB | `bcb/files/` e `bcb/markdown/` | HTML / JSON / Markdown |
| Certification | `certification/data-simple/` | Markdown + anexos |
| Swagger | `swagger/docs/` e `swagger/all-services-repo/` | Markdown + `llms.txt` + `llms-full.txt` + YAML/JSON |
| Participants | `data/participants/` | JSON bruto + Markdown por participante |
| YouTube (pré-coletado) | `yt/subtitles/` | Markdown (19 transcrições) |

### Processamento e Consolidação

| Diretório / Arquivo | Descrição |
|---|---|
| `data/references/openapi/` | Especificações OpenAPI consolidadas |
| `data/references/guides/` | Guias técnicos do Confluence |
| `data/references/certification/` | Work items e wikis de certificação |
| `data/references/subtitles/` | Transcrições de workshops do YouTube |
| `data/references/INDEX.md` | Índice do acervo consolidado |
| `data/participants/` | Participantes e `openid-configuration` |
| `data/link-mapping/` | `link-mapping.{json,md,csv}`, `mapping-config.json`, `remapping-report.{json,md}`, `links-updated-report.{json,md}` |
| `data-YYYY-MM-DD.zip` | Pacote compactado da pasta `data/` |

---

## Pré-requisitos e Notas

- **Node.js** 18+ (recomendado **22**) e **npm**
- **Python 3** (apenas para `run-add-python.sh` e `run-bcb-python.sh`)
- **`git`** (para `run-swagger.sh`) e **`zip`** (para Fase 4)
- **Variáveis de ambiente opcionais** (apenas se necessário em execução local):
  - `GITLAB_TOKEN` — exigida por `certification/scraper-simples.js`.
  - `CONFLUENCE_USERNAME` / `CONFLUENCE_API_TOKEN` — opcionais para espaços privados do Confluence.
- **Em CI (`CI=true`):** `run-copy_skills.sh` sai com código `0` sem copiar nada para caminhos locais do macOS/OneDrive.
- **Correção no `run-swagger.sh`:** o script agora faz `cd "$SWAGGER_DIR"` antes de rodar `node index.js` (anteriormente usava `PROJECT_ROOT` e acabava disparando `scripts/run.js`).
