---
name: open-finance-brasil
description: "Referência técnica do Open Finance Brasil (Open Banking Brasil): especificações OpenAPI/Swagger, guias do Portal do Desenvolvedor, normativos BCB (Resoluções e Instruções Normativas), informes, segurança (FAPI, DCR, mTLS, certificados), certificação (Conformance Suite, FVP, CIBA), participantes e openid-configuration. Use ao consultar endpoints, schemas, consentimento, Pix/pagamentos, jornadas, SLA, homologação ou ao implementar, integrar ou revisar APIs financeiras brasileiras."
license: Apache-2.0
compatibility: Funciona em qualquer agente compatível com SKILL.md (Claude Code, Codex, OpenCode, Hermes, Cursor, Gemini CLI, Windsurf, etc). Requer acesso ao diretório references/ local.
metadata:
  author: Danil0ws
  version: "2.1.0"
  category: api-documentation
  tags: open-finance, open-banking, brazil, api, swagger, openapi, fapi, dcr, mtls, pix, bcb, banking, certification, conformance-suite, homologacao, fvp, ciba
  repository: https://github.com/Danil0ws/open-finance-brasil
  portal: https://openfinancebrasil.atlassian.net/wiki/spaces/OF
  openapi-repo: https://github.com/OpenBanking-Brasil/all-services-repo
  participants-directory: https://data.directory.openbankingbrasil.org.br/participants
  certification-repo: https://gitlab.com/raidiam-conformance/open-finance/certification
  certification-wiki: https://gitlab.com/raidiam-conformance/open-finance/certification/-/wikis
---

# Open Finance Brasil — Skill de Referência

Skill para consultar o acervo local do **Portal do Desenvolvedor do Open Finance Brasil**, regulamentado pelo Banco Central do Brasil.

## Como usar esta skill

1. **Classifique a solicitação**: contrato OAS/Swagger, segurança, jornada, certificação, diretriz operacional, informe, normativo ou participantes.
2. **Consulte o índice**: use [`references/INDEX.md`](references/INDEX.md) para localizar o domínio correto.
3. **Prefira fontes locais**: leia primeiro arquivos em `references/guides/`, `references/openapi/`, `references/regulatory/`, `references/reports/` e `references/certification/`.
4. **Preserve versões exatas**: nunca substitua automaticamente versões `rc`, `beta` ou `old` pela versão vigente sem confirmar.
5. **Valide na fonte oficial**: para cronogramas, comunicados recentes ou vigência normativa, confirme no Portal do Desenvolvedor ou no repositório oficial no GitHub.
6. **Cite a origem**: sempre indique qual arquivo local (ou URL oficial) fundamentou a resposta.
7. **Ignore imagens**: o acervo contém apenas texto. Links como `![...](images/...)` nos guias apontam para arquivos não incluídos; não tente abri-los. Se a informação estiver só na imagem, avise e indique a página oficial.

## Estrutura do acervo local

O diretório `references/` reúne o snapshot consolidado:

| Diretório / Arquivo | Conteúdo | Quando usar |
|---|---|---|
| `references/guides/` | Guias técnicos, jornadas, segurança, UX, APIs (4.700 arquivos, 719 pastas) | Contexto de negócio, fluxos, regras, histórico de versões |
| `references/openapi/` | Especificações OpenAPI/Swagger (populado pelo módulo `swagger` do `auto-docs`) | Endpoints, schemas, request/response |
| `references/regulatory/` | Instruções Normativas e Resoluções BCB (267 arquivos) | Normativos, regulação, compliance |
| `references/reports/` | Informes numerados do ecossistema (845 arquivos) | Comunicados oficiais |
| `references/certification/` | Conformance Suite, FVP, CIBA, testes e homologação (2.973 arquivos) | Procedimentos de certificação, testes, portabilidade |
| ↳ `references/certification/wikis/` | Wikis e procedimentos (163 arquivos) | Guias de execução, FVP, release notes |
| ↳ `references/certification/work-items/` | Issues e planejamento (2.810 arquivos) | Casos históricos, bugs, discussões de testes |
| `references/subtitles/` | Transcrições de workshops oficiais *(quando sincronizadas pelo pipeline)* | Explicações e sessões de dúvidas de workshops |
| `participants/` | Diretório de participantes e `openid-configuration` *(quando sincronizado pelo pipeline)* | Endpoints de autorização, `OrganisationId`, metadata OIDC |
| `references/INDEX.md` | Inventário completo do acervo | Navegação e descoberta |
| `link-mapping/` | Relatórios e índices de links (9 arquivos) | Rastreamento entre URLs externas e arquivos locais |

**Total atual em `references/`**: **8.788 arquivos** organizados em **728 diretórios** (incluindo `INDEX.md`, `REFERENCE.md`, `CERTIFICATION.md` e `openapi-consultation.md`).

> Se `references/openapi/` estiver vazio ou sem a versão solicitada, siga imediatamente o procedimento de fallback para o GitHub oficial em [`references/openapi-consultation.md`](references/openapi-consultation.md).

## Fluxo para consultar APIs (OpenAPI/Swagger)

Quando precisar de endpoint, request, response, parâmetro ou schema:

1. **Identifique API e versão** solicitadas (não complete a versão por suposição).
2. **Busque no acervo local**: `references/openapi/` ou `references/guides/[API]/`.
3. **Use fallback GitHub** se não existir localmente: [procedimento detalhado](references/openapi-consultation.md).
4. **Informe fonte e versão** na resposta (arquivo local ou URL do repositório oficial).

### Fallback para repositório oficial

```text
Repositório: https://github.com/OpenBanking-Brasil/all-services-repo
Raw file: https://raw.githubusercontent.com/OpenBanking-Brasil/all-services-repo/refs/heads/main/<pasta-api>/<versao>.yaml
API listing: https://api.github.com/repos/OpenBanking-Brasil/all-services-repo/contents/<pasta-api>?ref=main
```

Exemplo — **API Contas de Dados Abertos v1.1.0**:

```text
https://raw.githubusercontent.com/OpenBanking-Brasil/all-services-repo/refs/heads/main/api_contas_de_dados_abertos_do_open_finance_brasil/1.1.0.yaml
```

## Certificação e Conformidade

Para consultas sobre **certificação**, **testes de conformidade** e **homologação**:

### Wikis de Certificação (163 documentos)

A pasta `references/certification/wikis/` contém:

- **FVP (Functional Verification Process)**: procedimentos de teste (PT/EN)
  - Automática (diária, sem jornada do usuário)
  - Manual Imediata (portabilidade, pagamentos, inscrições)
  - Manual Agendada (pagamentos recorrentes, etc.)
  - Jornada Otimizada (Pix, consentimentos)
- **CIBA (Client Initiated Backchannel Authentication)**: fluxo de autenticação, dados de cliente e configurações de teste.
- **Conformance Suite**: requisitos (Java, Maven, Docker), setup com Docker Compose ou IDE, debugging e desenvolvimento.
- **Módulos de Teste**: Portabilidade, Pagamentos, Consentimentos, Diretório, DCR etc., com especificações por versão, validações e release notes.

### Work Items (2.810 registros)

A pasta `references/certification/work-items/` reúne rastreadores de trabalho, issues, falhas conhecidas e planejamento de testes.

### Quando consultar certificação

- Preparar produto ou serviço para homologação.
- Entender e executar a Conformance Suite localmente.
- Verificar breaking changes e novas validações em testes.
- Conferir compatibilidade com versões específicas de APIs.
- Planejar testes manuais ou automáticos de jornada do usuário.

## Análise de especificação OAS

Siga esta ordem ao explicar uma API:

1. `info` — título, versão, descrição, contato.
2. `servers` — URL base e ambiente.
3. `tags` — agrupamento funcional.
4. `paths` — métodos, parâmetros, request/response, códigos de erro.
5. `components.schemas` — modelos, enums, formatos, relacionamentos.
6. `components.securitySchemes` — autenticação e requisitos de segurança.
7. Extensões Open Finance — idempotência, paginação, assinatura, headers regulatórios e certificação requerida.

## Fontes oficiais

| Recurso | URL |
|---|---|
| Portal do Desenvolvedor | https://openfinancebrasil.atlassian.net/wiki/spaces/OF |
| Repositório de Especificações | https://github.com/OpenBanking-Brasil/all-services-repo |
| Diretório de Participantes | https://data.directory.openbankingbrasil.org.br/participants |
| Estrutura de Governança | https://openfinancebrasil.org.br/governanca/ |
| Certificação (GitLab) | https://gitlab.com/raidiam-conformance/open-finance/certification |

## Regras de referência

- **Referência local** = snapshot versionado (reprodutível e atualizado diariamente via GitHub Actions a partir da branch `automatic`).
- **Especificação remota** = arquivo oficial no GitHub; use para confirmar versão/schema ausente localmente.
- **Fonte normativa viva** = Portal/Confluence; necessária para cronogramas e comunicados atuais.
- **Versões históricas** (`old/`, `beta`, `rc`, `Legada`) = podem não ser vigentes; confirme antes de recomendar uso em produção.

## Referências detalhadas

- [REFERÊNCIA COMPLETA](references/REFERENCE.md) — Mapa detalhado do Portal do Desenvolvedor
- [CERTIFICAÇÃO](references/CERTIFICATION.md) — Guia especializado sobre conformidade e testes
- [CONSULTA OPENAPI](references/openapi-consultation.md) — Procedimento completo de fallback GitHub
- [ÍNDICE LOCAL](references/INDEX.md) — Inventário do acervo
- [MAPEAMENTO DE LINKS](link-mapping/LINK_MAPPING_GUIDE.md) — Guia dos relatórios em `link-mapping/`
- [WIKIS DE CERTIFICAÇÃO](references/certification/wikis/) — Procedimentos (163 documentos)
- [WORK ITEMS](references/certification/work-items/) — Rastreadores (2.810 registros)

## Fora do escopo

- **Regras societárias de adesão**: direcione para https://openfinancebrasil.org.br/governanca/
- **Suporte a incidentes de produção**: direcione para o Service Desk oficial.
- **Acesso a Jira/Confluence privado ou issues ao vivo**: esta skill fornece snapshots locais; para issues atuais, consulte o repositório GitLab oficial da Conformance Suite.
