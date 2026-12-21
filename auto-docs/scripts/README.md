# Scripts de Automação - Auto-Docs

Esta pasta contém scripts para executar cada módulo do projeto de forma individual ou sequencial.

## Estrutura dos Scripts

### Scripts de Coleta de Dados

| Script | Módulo | Descrição |
|--------|--------|-----------|
| `run-add.sh` | ADD | Baixa páginas do Confluence do Open Finance Brasil |
| `run-add-python.sh` | ADD | Scripts Python auxiliares (conversão de imagens/PDF) |
| `run-bcb.sh` | BCB | Coleta normativos, feed RSS e informes do Open Finance |
| `run-bcb-python.sh` | BCB | Scripts Python para conversão para Markdown |
| `run-certification.sh` | Certification | Coleta work items e wikis do GitLab |
| `run-swagger.sh` | Swagger | Clona repositório e gera documentação OpenAPI |

### Scripts de Processamento de Dados

| Script | Descrição |
|--------|-----------|
| `run-generate-index.sh` | Gera índice do acervo references/ |
| `run-map-external-links.sh` | Mapeia links externos nos arquivos markdown |
| `run-remap-links.sh` | Remapeia links externos para caminhos locais |
| `run-update-links.sh` | Atualiza links usando mapeamento JSON |

### Script Principal

| Script | Descrição |
|--------|-----------|
| `run-all.sh` | Executa **todos** os módulos em sequência |

## Uso Individual

Executar um módulo específico:

```bash
# Módulos de coleta
./scripts/run-add.sh          # Confluence → Markdown
./scripts/run-bcb.sh          # BCB → Normativos + Feed
./scripts/run-certification.sh work-items   # GitLab work items
./scripts/run-certification.sh wikis        # GitLab wikis
./scripts/run-swagger.sh      # OpenAPI → Markdown

# Módulos de processamento
./scripts/run-generate-index.sh   # Gerar índice
./scripts/run-map-external-links.sh  # Mapear links
./scripts/run-remap-links.sh      # Remapear links
./scripts/run-update-links.sh     # Atualizar links
```

## Uso Completo

Executar todos os módulos em sequência:

```bash
# Executar todos os módulos
./scripts/run-all.sh
```

Ou via npm:

```bash
npm run all
```

## Fluxo de Execução do `run-all.sh`

```
┌─────────────────────────────────────────────────────────────────┐
│                      run-all.sh                                  │
├─────────────────────────────────────────────────────────────────┤
│  FASE 1: COLETA DE DADOS                                        │
│  ├── 1. add          → Confluence → Markdown                     │
│  ├── 2. bcb          → BCB → Normativos + Feed + Informes        │
│  ├── 3. certification → GitLab → Work Items + Wikis              │
│  └── 4. swagger      → OpenAPI → Documentação Markdown           │
├─────────────────────────────────────────────────────────────────┤
│  FASE 2: CONSOLIDAÇÃO                                           │
│  └── run.js           → Copia tudo para data/                    │
├─────────────────────────────────────────────────────────────────┤
│  FASE 3: PROCESSAMENTO                                          │
│  ├── generate-index   → Gera INDEX.md do acervo                  │
│  ├── map-external-links → Mapeia links externos                  │
│  ├── remap-links      → Substitui URLs por caminhos locais       │
│  └── update-links     → Atualiza links nos arquivos              │
└─────────────────────────────────────────────────────────────────┘
```

## Pré-requisitos

- **Node.js** (v16+)
- **Python 3** (para scripts auxiliares)
- **npm** (para instalar dependências dos módulos)

### Variáveis de Ambiente

| Variável | Módulo | Descrição |
|----------|--------|-----------|
| `GITLAB_TOKEN` | Certification | Token de acesso à API do GitLab |
| `CONFLUENCE_USERNAME` | ADD | Usuário do Confluence (se necessário) |
| `CONFLUENCE_API_TOKEN` | ADD | Token de API do Confluence (se necessário) |

Exemplo de configuração:

```bash
# Exportar token do GitLab
export GITLAB_TOKEN=glpat-xxxxx

# Exportar credenciais do Confluence (se espaço privado)
export CONFLUENCE_USERNAME=seu-email@empresa.com
export CONFLUENCE_API_TOKEN=seu-token-do-confluence
```

## Saídas dos Módulos

### Módulos de Coleta

| Módulo | Diretório de Saída | Formato |
|--------|-------------------|---------|
| ADD | `add/openfinance_markdown/` | Markdown + imagens + PDFs |
| BCB | `bcb/files/ e bcb/markdown/` | Markdown + HTML + JSON |
| Certification | `certification/data-simple/` | Markdown + JSON + attachments |
| Swagger | `swagger/docs/` | Markdown + llms.txt |

### Módulos de Processamento

| Módulo | Diretório de Saída | Formato |
|--------|-------------------|---------|
| generate-index | `data/references/INDEX.md` | Markdown |
| map-external-links | `data/link-mapping/` | JSON + MD + CSV |
| remap-links | `data/link-mapping/` | JSON + MD |
| update-links | `data/link-mapping/` | JSON + MD |

### Consolidação

| Diretório | Descrição |
|-----------|-----------|
| `data/references/openapi/` | Especificações OpenAPI |
| `data/references/guides/` | Guias do Open Finance |
| `data/references/` | Normativos do BCB |
| `data/certification/` | Work items e wikis |
| `data/link-mapping/` | Relatórios de links |

## Executar via npm (alternativo)

```bash
# Executar todos os módulos
npm run all

# Executar módulos de coleta
npm run add
npm run bcb
npm run certification
npm run swagger

# Executar módulo de cópia
npm run copy

# Executar módulos de processamento
npm run generate-index
npm run map-links
npm run remap-links
npm run update-links
```