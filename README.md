# Open Finance Brasil — Agentic Skill

[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](https://www.apache.org/licenses/LICENSE-2.0)
[![AgenticSkills](https://img.shields.io/badge/AgenticSkills-Compatible-brightgreen.svg)](https://agentskills.io/specification)
[![Category](https://img.shields.io/badge/category-API%20Documentation-informational.svg)](https://agenticskills.io)

Skill para agentes de IA consultarem especificações OpenAPI/Swagger, guias técnicos, normativos do Banco Central do Brasil (BCB), informes oficiais, segurança (FAPI, DCR, mTLS), certificação/conformidade, participantes e requisitos não-funcionais do **Open Finance Brasil**.

---

## Sumário

- [Instalação](#instalação)
- [O que esta skill oferece](#o-que-esta-skill-oferece)
- [Quando usar](#quando-usar)
- [Arquitetura do repositório e automação](#arquitetura-do-repositório-e-automação)
- [Estrutura de arquivos](#estrutura-de-arquivos)
- [Estatísticas do acervo](#estatísticas-do-acervo)
- [Exemplos de consulta](#exemplos-de-consulta)
- [Automação (`auto-docs`)](#automação-auto-docs)
- [Fontes oficiais](#fontes-oficiais)
- [Compatibilidade](#compatibilidade)
- [Contribuindo](#contribuindo)
- [Licença](#licença)

---

## Instalação

### Via `npx skills` (OpenCode, Claude Code e compatíveis)

```bash
npx skills add Danil0ws/open-finance-brasil -a opencode
```

### Claude Code

```bash
npx skills add https://github.com/Danil0ws/open-finance-brasil --skill open-finance-brasil
```

### Hermes

```bash
hermes skills tap add Danil0ws/open-finance-brasil
```

### Instalação manual (outros agentes)

Clone a branch `main` (que contém apenas a skill e os dados consolidados, sem os scripts de coleta) e copie para o diretório de skills do seu agente. Consulte os caminhos por plataforma em [AGENTS.md](AGENTS.md).

```bash
git clone --branch main --single-branch https://github.com/Danil0ws/open-finance-brasil.git
```

Qualquer agente compatível com o padrão [AgenticSkills.io](https://agenticskills.io) / [agentskills.io](https://agentskills.io/) pode carregar esta skill via `SKILL.md`.

---

## O que esta skill oferece

Consulta ao acervo local consolidado do ecossistema Open Finance Brasil:

- **Especificações OpenAPI/Swagger** — Endpoints, schemas, parâmetros, request/response, códigos de erro e fallback oficial no GitHub (`OpenBanking-Brasil/all-services-repo`).
- **Guias técnicos** — Documentação do Portal do Desenvolvedor (Confluence espaço `OF`), jornadas, fluxos, UX e casos de erro, preservando versões vigentes e históricas (`old/`, `beta`, `rc`).
- **Segurança** — FAPI Brasil, DCR, mTLS, certificados, assinaturas JWS/JWT e requisitos de consentimento.
- **Normativos BCB** — Instruções Normativas e Resoluções do Banco Central do Brasil.
- **Informes oficiais** — Comunicados e relatórios numerados do ecossistema.
- **Certificação e conformidade** — Conformance Suite, FVP (automática, manual imediata, manual agendada e jornada otimizada), CIBA, wikis e work items de certificação.
- **Mapeamento de links** — Índices cruzados em JSON, Markdown e CSV com mapeamento entre URLs externas e arquivos locais.
- **Transcrições e participantes** — O pipeline de automação também suporta transcrições de workshops do YouTube (`references/subtitles/`) e diretório de participantes com `openid-configuration` (`participants/`).

---

## Quando usar

- Consultar endpoints, versões, schemas ou payloads de APIs do Open Finance Brasil.
- Validar requisitos de segurança (FAPI, DCR, mTLS, consentimento, certificados).
- Verificar SLAs, limites operacionais e requisitos não-funcionais.
- Consultar Instruções Normativas, Resoluções BCB e informes oficiais.
- Implementar, integrar, revisar ou depurar código que consome ou expõe APIs do Open Finance.
- Preparar testes de homologação e certificação (Conformance Suite, FVP).

---

## Arquitetura do repositório e automação

O repositório utiliza **duas branches** para manter a skill leve e limpa na branch padrão:

| Branch | Finalidade | Conteúdo principal |
|---|---|---|
| `main` | Distribuição da skill e dados consolidados | `SKILL.md`, `AGENTS.md`, `README.md`, `references/`, `link-mapping/`, `.github/workflows/auto-docs.yml` |
| `automatic` | Código e pipeline de coleta/processamento | Todo o código de automação em `auto-docs/` |

### Fluxo diário no GitHub Actions

O workflow `.github/workflows/auto-docs.yml` (na branch padrão `main`) executa automaticamente **todo dia às 06:00 UTC (03:00 BRT)** e também aceita disparo manual (`workflow_dispatch`):

```mermaid
flowchart LR
    A["Schedule diário (06:00 UTC)\nou workflow_dispatch"] --> B["Checkout branch main\n(main-repo)"]
    A --> C["Checkout branch automatic\n(automatic-repo)"]
    C --> D["Executa npm run all\nem auto-docs/ (CI=true)"]
    D --> E["Consolida saída em\nauto-docs/data/"]
    E --> F["rsync sem --delete\npara a raiz de main-repo"]
    B --> F
    F --> G{"Há alterações?"}
    G -- Sim --> H["Commit e push\nna branch main"]
    G -- Não --> I["Finaliza sem commit"]
```

**Comportamentos importantes do workflow:**
- Não exige tokens nem secrets configurados no repositório.
- O módulo `copy_skills.js` (que copia para pastas locais do macOS/OneDrive) é automaticamente ignorado quando `CI=true`.
- O `rsync` roda **sem `--delete`** para preservar `SKILL.md`, `AGENTS.md`, `README.md`, `.github/`, arquivos mantidos manualmente (`CERTIFICATION.md`, `REFERENCE.md`, `openapi-consultation.md`) e diretórios existentes caso algum módulo de coleta falhe temporariamente.
- Como `certification/scraper-simples.js` exige `GITLAB_TOKEN`, sem esse token ele encerra com erro controlado (`|| true` no `run-all.sh`) e os arquivos existentes de `references/certification/` na `main` são preservados.

---

## Estrutura de arquivos

### Branch `main` (consumida pelos agentes)

```text
open-finance-brasil/
├── .github/
│   └── workflows/
│       └── auto-docs.yml             # Automação diária no GitHub Actions
├── SKILL.md                          # Instruções e metadados da skill para agentes
├── README.md                         # Documentação geral do projeto
├── AGENTS.md                         # Guia de integração por plataforma
├── references/                       # Acervo local consolidado (8.788 arquivos)
│   ├── guides/                       # Guias técnicos do Confluence (4.700 arquivos, 719 pastas)
│   ├── openapi/                      # Especificações OpenAPI (populado pelo módulo swagger)
│   ├── regulatory/                   # Normativos BCB (267 arquivos)
│   ├── reports/                      # Informes e comunicados (845 arquivos)
│   ├── certification/                # Certificação e conformidade (2.973 arquivos)
│   │   ├── wikis/                    # Wikis e procedimentos (163 arquivos)
│   │   └── work-items/               # Issues e rastreadores (2.810 arquivos)
│   ├── INDEX.md                      # Índice completo do acervo
│   ├── REFERENCE.md                  # Mapa detalhado do Portal do Desenvolvedor
│   ├── CERTIFICATION.md              # Guia de certificação, Conformance Suite e FVP
│   └── openapi-consultation.md       # Procedimento de fallback para OpenAPI no GitHub
└── link-mapping/                     # Relatórios e índices de links (9 arquivos)
    ├── LINK_MAPPING_GUIDE.md         # Guia de uso dos relatórios de links
    ├── link-mapping.json             # Índice completo em JSON
    ├── link-mapping.csv              # Índice completo em CSV
    ├── link-mapping.md               # Índice completo em Markdown
    ├── mapping-config.json           # Configuração de mapeamento
    ├── remapping-report.{json,md}    # Relatório de remapeamento de URLs
    └── links-updated-report.{json,md}# Relatório de links atualizados
```

> Na branch `automatic`, além da estrutura acima, existe a pasta `auto-docs/` com os coletores e scripts de processamento (veja [`auto-docs/README.md`](https://github.com/Danil0ws/open-finance-brasil/blob/automatic/auto-docs/README.md)).
> Após execuções do pipeline com todos os módulos ativos, o acervo também inclui `references/openapi/`, `references/subtitles/` (19 transcrições de workshops disponíveis em `auto-docs/yt/subtitles/`) e `participants/` (diretório de participantes e `openid-configuration`).

---

## Estatísticas do acervo

Contagens verificadas no snapshot atual do repositório:

| Categoria | Quantidade |
|---|---:|
| Total em `references/` | **8.788 arquivos** (728 diretórios) |
| Guias técnicos (`references/guides/`) | 4.700 |
| Certificação — total (`references/certification/`) | 2.973 |
| ↳ Wikis (`references/certification/wikis/`) | 163 |
| ↳ Work items (`references/certification/work-items/`) | 2.810 |
| Informes (`references/reports/`) | 845 |
| Normativos BCB (`references/regulatory/`) | 267 |
| Arquivos de referência na raiz de `references/` | 4 |
| Especificações OpenAPI (`references/openapi/`) | 0 *(snapshot atual; ver nota abaixo)* |
| Arquivos em `link-mapping/` | 9 (~22 MB) |
| Transcrições na branch `automatic` (`auto-docs/yt/subtitles/`) | 19 |

> **Nota sobre `references/openapi/`:** o script `auto-docs/scripts/run-swagger.sh` possuía um bug que o fazia executar `scripts/run.js` em vez de `swagger/index.js`. Esse bug foi corrigido na branch `automatic` para que as próximas execuções do workflow populem `references/openapi/`. Enquanto isso, utilize o procedimento de fallback oficial em [references/openapi-consultation.md](references/openapi-consultation.md).

### Estatísticas do mapeamento de links (`link-mapping/link-mapping.json`)

| Métrica | Valor |
|---|---:|
| Arquivos analisados | 4.714 |
| Total de links detectados | 21.938 |
| Links externos | 12.308 |
| Links internos | 9.630 |
| Entradas únicas em `links` | 3.686 |
| Relatório gerado em | 18/09/2026 |

---

## Exemplos de consulta

### Endpoints e schemas

```text
Qual o endpoint para criar consentimento no Open Finance Brasil?
Qual o schema de request para iniciação de pagamento Pix?
Liste as diferenças entre as versões da API de Contas (v2).
```

### Segurança e autenticação

```text
Quais são os requisitos de mTLS no Open Finance Brasil?
Como funciona o Dynamic Client Registration (DCR)?
Quais headers de segurança e idempotência são obrigatórios?
```

### Normativos e certificação

```text
O que determina a Instrução Normativa BCB 170 sobre Open Finance?
Quais os procedimentos da FVP Automática e Manual Imediata?
Como configurar localmente a Conformance Suite?
```

---

## Automação (`auto-docs`)

Toda a automação de coleta, consolidação e processamento vive na branch **`automatic`** em `auto-docs/`.

Documentação detalhada:
- Visão geral, módulos, requisitos e execução: [`auto-docs/README.md`](https://github.com/Danil0ws/open-finance-brasil/blob/automatic/auto-docs/README.md)
- Referência dos scripts shell e fluxo do `run-all.sh`: [`auto-docs/scripts/README.md`](https://github.com/Danil0ws/open-finance-brasil/blob/automatic/auto-docs/scripts/README.md)

Resumo rápido para rodar localmente:

```bash
git checkout automatic
cd auto-docs
npm run all
```

---

## Fontes oficiais

| Recurso | URL |
|---|---|
| Portal do Desenvolvedor (Confluence) | https://openfinancebrasil.atlassian.net/wiki/spaces/OF |
| Repositório de Especificações OpenAPI | https://github.com/OpenBanking-Brasil/all-services-repo |
| Diretório de Participantes | https://data.directory.openbankingbrasil.org.br/participants |
| Estrutura de Governança | https://openfinancebrasil.org.br/governanca/ |
| Repositório de Certificação (Conformance Suite) | https://gitlab.com/raidiam-conformance/open-finance/certification |

---

## Compatibilidade

Compatível com o padrão [AgenticSkills.io](https://agenticskills.io) / [agentskills.io](https://agentskills.io/) e testável em:

- Claude Code (Anthropic)
- OpenAI Codex
- OpenCode
- Hermes
- Cursor
- Gemini CLI (Google)
- GitHub Copilot
- Windsurf
- Roo Code
- Amp
- Goose
- Qualquer agente com suporte a `SKILL.md`

---

## Contribuindo

1. **Melhorias na skill ou documentação** (`SKILL.md`, `AGENTS.md`, `README.md`): abra PR contra a branch `main`.
2. **Melhorias nos scrapers e scripts de automação** (`auto-docs/`): abra PR contra a branch `automatic`.
3. **Nunca** commite arquivos `.env` ou tokens de API — mantenha credenciais fora do controle de versão.
4. Ao atualizar contagens ou referências, baseie-se no conteúdo real gerado em `references/` e `link-mapping/`.

---

## Licença

Distribuído sob a licença **Apache License 2.0**.

---

**Última atualização da documentação:** 21/12/2026 | **Versão da skill:** 2.1.0 | **Fonte:** Portal do Desenvolvedor do Open Finance Brasil
