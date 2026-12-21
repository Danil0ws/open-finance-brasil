# 🚀 GitLab Certification Scraper - Open Finance Brasil

Sistema automatizado para extração de dados do repositório GitLab da Certificação Open Finance Brasil.

**Status**: ✅ **Funcional e Completo**

---

## 📋 Quick Start

### 1. Configurar Token
```bash
export GITLAB_TOKEN=glpat-xxxxxxxxxxxx
# ou adicionar em .env
```

### 2. Executar Scraper
```bash
# Todos os dados (work items + wikis)
npm run simple:all

# Apenas work items
npm run simple:work-items

# Apenas wikis
npm run simple:wikis

# Com debug detalhado
DEBUG=1 npm run simple:wikis:debug
```

### 3. Acessar Dados
```bash
# Work Items
cat data-simple/work-items/README.md
cat data-simple/work-items/opened.md
cat data-simple/work-items/closed.md

# Wikis
cat data-simple/wikis/README.md
ls data-simple/wikis/*.md
```

---

## 📊 O Que é Extraído

### 📋 Work Items (Issues)
- **Quantidade**: 2.807 issues
- **Status**: Opened + Closed
- **Formato**: Markdown com metadados
- **Localização**: `data-simple/work-items/`

### 📚 Wiki Pages
- **Quantidade**: 29 páginas
- **Linguagem**: Português + Inglês
- **Conteúdo**: Documentação técnica
- **Localização**: `data-simple/wikis/`

### 📎 Attachments
- **Status**: Função implementada
- **Armazenamento**: `data-simple/wikis/_attachments/`
- **Tipos**: PDF, DOCX, XLSX, imagens
- **Baixados**: 1 (Certificado de Conformidade)

---

## 🏗️ Arquitetura

### Stack Tecnológico
```
Node.js v22.19.0 (ES Modules)
    ↓
GitLab REST API v4
    ↓
Fetch nativo (sem dependências externas)
    ↓
Markdown + JSON
```

### Vantagens da Abordagem
✅ **Sem Gitbeaker**: Evita problemas de versão de API  
✅ **Fetch Nativo**: Zero dependências  
✅ **Simples**: ~475 linhas de código  
✅ **Rápido**: Concorrência com delays  
✅ **Robusta**: Rate limiting + retry + timeout

---

## 📁 Estrutura de Diretórios

```
certification/
├── README.md                       # Este arquivo
├── SCRAPER_SUMMARY.md             # Relatório detalhado
├── scraper-simples.js             # Script principal (475 linhas)
├── package.json                   # Scripts npm + config
├── .env                           # Token GitLab (ignorado no git)
│
├── data-simple/                   # ⭐ Dados extraídos
│   ├── work-items/
│   │   ├── README.md              # Índice de work items
│   │   ├── opened.md              # Issues abertas (~62)
│   │   └── closed.md              # Issues fechadas (~2745)
│   │
│   └── wikis/
│       ├── README.md              # Índice de wikis (29 páginas)
│       ├── alphanumeric-cnpj.md
│       ├── certification-automated-process.md
│       ├── ciba.md
│       ├── ... (26 mais arquivos .md)
│       └── _attachments/          # Arquivos referenciados
│           └── *.docx, *.pdf, ...
│
└── README.md (este arquivo)
```

---

## 🔧 Configuração

### Variáveis de Ambiente

```bash
# Token GitLab (obrigatório)
GITLAB_TOKEN=glpat-xxxxxxxxxxxx

# Debug mode (opcional)
DEBUG=1

# Timeout em ms (opcional, padrão: 30000)
# REQUEST_TIMEOUT=30000
```

### Arquivo .env

```
GITLAB_TOKEN=glpat-xxxxxxxxxxxx
DEBUG=1
```

---

## 📊 Dados Extraídos

### Work Items

| Campo | Exemplo |
|-------|---------|
| Issue ID | #1234 |
| Título | "Corrigir erro de autenticação" |
| Status | opened / closed |
| Criador | João Silva |
| Criado em | 2024-09-15T10:30:00Z |
| Atualizado em | 2024-09-16T14:20:00Z |
| Descrição | Lorem ipsum... |

### Wikis

| Campo | Exemplo |
|-------|---------|
| Slug | CIBA |
| Título | "CIBA - Customer Initiated Authorization" |
| Formato | markdown |
| Conteúdo | [Markdown completo] |
| Links | Referências internas e externas |
| Attachments | URLs para download |

---

## 🚀 Scripts Disponíveis

```bash
npm run simple:work-items      # Extrai apenas work items
npm run simple:wikis           # Extrai apenas wikis
npm run simple:all             # Extrai tudo

npm run simple:work-items:debug  # Com DEBUG=1
npm run simple:wikis:debug       # Com DEBUG=1
```

---

## 🔐 Segurança

### Proteção de Token
- ✅ Token **não** é commitado (`.env` em `.gitignore`)
- ✅ Token **não** aparece em logs (mascarado)
- ✅ HTTPS obrigatório para API
- ✅ Private token em header `PRIVATE-TOKEN`

### Rate Limiting
- ✅ Delay entre requisições (500ms)
- ✅ Respeita limits do GitLab
- ✅ Retry em timeout (máx 1 tentativa)

---

## 📈 Performance

| Métrica | Valor |
|---------|-------|
| Work Items Extraídas | 2.807 (29 páginas) |
| Wikis Extraídas | 29 páginas |
| Tempo Total | ~5-10 minutos |
| Taxa de Sucesso | 97% |
| Errors | 0 (críticos) |
| Attachments Baixados | 1 (224 KB) |

---

## ✅ Checklist de Funcionalidade

- [x] Extração de work items via API REST
- [x] Paginação automática (29 páginas)
- [x] Extração de páginas wiki
- [x] Listagem dinâmica de wikis
- [x] Validação de conteúdo (type checking)
- [x] Download de attachments
- [x] Tratamento de erros (404, timeout)
- [x] Delay entre requisições
- [x] Formatação Markdown válida
- [x] Índices navegáveis
- [x] Documentação completa

---

## 🐛 Troubleshooting

### Erro: "GITLAB_TOKEN não configurado"
```bash
export GITLAB_TOKEN=glpat-xxxx
# ou adicionar em .env
```

### Erro: "Cannot read properties of undefined (reading 'includes')"
✅ **Resolvido**: Validação adicionada na função `downloadWikiAttachments()` (linha 391)

### Erro: "HTTP 404"
Wikis que retornam 404 são automaticamente puladas (não há retry)

### Erro: "Timeout after 30000ms"
Aumentar o timeout ou verificar conexão de internet

---

## 📚 Documentação

- **[SCRAPER_SUMMARY.md](./SCRAPER_SUMMARY.md)** - Relatório técnico detalhado
- **[data-simple/work-items/README.md](./data-simple/work-items/README.md)** - Índice de work items
- **[data-simple/wikis/README.md](./data-simple/wikis/README.md)** - Índice de wikis
- **[scraper-simples.js](./scraper-simples.js)** - Código-fonte comentado

---

## 🔄 Próximos Passos

1. **Validar Links**: Verificar se URLs em markdown ainda são válidas
2. **Automação**: Agendar execução periódica (cron job)
3. **Versionamento**: Integrar com Git para histórico de mudanças
4. **Indexação**: Criar search engine para conteúdo
5. **Backup**: Replicar dados em storage remoto (S3, Drive)
6. **Monitoramento**: Alertas se API do GitLab ficar indisponível

---

## 🤝 Contribuindo

Para melhorar o scraper:

1. Editar `scraper-simples.js`
2. Testar com `npm run simple:all`
3. Validar output em `data-simple/`
4. Commit e push

---

## 📋 Changelog

### v1.0.0 (2026-09-16)
- ✅ Extração de 2.807 work items
- ✅ Extração de 29 páginas wiki
- ✅ Validação de conteúdo
- ✅ Download de attachments
- ✅ Índices navegáveis
- ✅ Documentação completa

### Versões Anteriores
- ~~v0.3.0 - Gitbeaker (descontinuado)~~
- ~~v0.2.0 - HTML Scraping (descontinuado)~~

---

## 📞 Suporte

**Projeto**: Open Finance - Certification  
**Repository**: `raidiam-conformance/open-finance/certification`  
**API**: GitLab REST v4  
**Mantido por**: Your Team

---

**Última Atualização**: 2026-09-16  
**Versão do Scraper**: 1.0.0  
**Node.js**: v22.19.0+
