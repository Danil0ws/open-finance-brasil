# Agent Integration Guide

This document provides platform-specific integration instructions for the **Open Finance Brasil** skill.

## Platform Compatibility

This skill follows the [AgenticSkills.io](https://agenticskills.io) / [agentskills.io](https://agentskills.io/) specification and works across all major AI agent platforms that support `SKILL.md`.

## Quick Install (Recommended)

Use the `main` branch (contains only the skill and consolidated data; automation scripts live on the `automatic` branch):

```bash
# OpenCode / compatible agents
npx skills add Danil0ws/open-finance-brasil -a opencode

# Claude Code
npx skills add https://github.com/Danil0ws/open-finance-brasil --skill open-finance-brasil

# Hermes
hermes skills tap add Danil0ws/open-finance-brasil
```

## Installation Paths by Platform

### Claude Code (Anthropic)

**Path:** `~/.claude/skills/open-finance-brasil/SKILL.md`

```bash
mkdir -p ~/.claude/skills/open-finance-brasil
cp -r . ~/.claude/skills/open-finance-brasil/
ls ~/.claude/skills/open-finance-brasil/SKILL.md
```

### OpenAI Codex

**Path:** `~/.codex/skills/open-finance-brasil/SKILL.md`

```bash
mkdir -p ~/.codex/skills/open-finance-brasil
cp -r . ~/.codex/skills/open-finance-brasil/
ls ~/.codex/skills/open-finance-brasil/SKILL.md
```

### Cursor

**Path:** `.cursor/skills/open-finance-brasil/SKILL.md` (project-level)

```bash
mkdir -p .cursor/skills/open-finance-brasil
cp -r . .cursor/skills/open-finance-brasil/
ls .cursor/skills/open-finance-brasil/SKILL.md
```

### Gemini CLI (Google)

**Path:** `~/.gemini/skills/open-finance-brasil/SKILL.md`

```bash
mkdir -p ~/.gemini/skills/open-finance-brasil
cp -r . ~/.gemini/skills/open-finance-brasil/
ls ~/.gemini/skills/open-finance-brasil/SKILL.md
```

### GitHub Copilot

**Path:** `.github/skills/open-finance-brasil/SKILL.md` (repository-level)

```bash
mkdir -p .github/skills/open-finance-brasil
cp -r . .github/skills/open-finance-brasil/
ls .github/skills/open-finance-brasil/SKILL.md
```

### Windsurf

**Path:** `.windsurf/skills/open-finance-brasil/SKILL.md` (project-level)

```bash
mkdir -p .windsurf/skills/open-finance-brasil
cp -r . .windsurf/skills/open-finance-brasil/
ls .windsurf/skills/open-finance-brasil/SKILL.md
```

### Roo Code

**Path:** `.roo/skills/open-finance-brasil/SKILL.md` (project-level)

```bash
mkdir -p .roo/skills/open-finance-brasil
cp -r . .roo/skills/open-finance-brasil/
ls .roo/skills/open-finance-brasil/SKILL.md
```

### Amp

**Path:** `.amp/skills/open-finance-brasil/SKILL.md` (project-level)

```bash
mkdir -p .amp/skills/open-finance-brasil
cp -r . .amp/skills/open-finance-brasil/
ls .amp/skills/open-finance-brasil/SKILL.md
```

### Goose

**Path:** `.goose/skills/open-finance-brasil/SKILL.md` (project-level)

```bash
mkdir -p .goose/skills/open-finance-brasil
cp -r . .goose/skills/open-finance-brasil/
ls .goose/skills/open-finance-brasil/SKILL.md
```

> **Note:** When copying manually from a git checkout, make sure you are on the `main` branch (or avoid copying `.git/` and `auto-docs/` from `automatic`).

## Skill Activation

The skill activates when the agent detects queries related to:

- Open Finance Brasil / Open Banking Brasil
- API endpoints, schemas, Swagger, OpenAPI
- FAPI, DCR, mTLS, consentimento, certificados
- Certificação funcional/de segurança (Conformance Suite, FVP, CIBA)
- SLA e requisitos não-funcionais de APIs financeiras brasileiras
- Instruções Normativas e Resoluções BCB
- Informes do ecossistema
- Diretório de participantes e `openid-configuration`

## Skill Behavior

Once activated, the skill should:

1. **Prefer local references**: check `references/` first (`guides/`, `openapi/`, `regulatory/`, `reports/`, `certification/`).
2. **Fallback to official sources**: follow [references/openapi-consultation.md](references/openapi-consultation.md) when a local OpenAPI file is missing.
3. **Preserve version accuracy**: never substitute `rc`, `beta`, or `old` versions without confirmation.
4. **Provide source attribution**: always cite the local file path or official URL consulted.

## Repository Branches & Automatic Updates

- **`main`**: published skill and consolidated data (`SKILL.md`, `AGENTS.md`, `README.md`, `references/`, `link-mapping/`, `.github/workflows/auto-docs.yml`).
- **`automatic`**: data collection and processing pipeline (`auto-docs/`).
- **Daily Sync**: GitHub Actions (`.github/workflows/auto-docs.yml` on `main`) runs daily at **06:00 UTC (03:00 BRT)** (and on manual `workflow_dispatch`), executes `npm run all` from `automatic`, and syncs generated `data/` into `main` using `rsync` without `--delete`.

## Troubleshooting

### Skill not activating

1. Verify `SKILL.md` exists at the expected platform path.
2. Check that the `name` field in frontmatter is valid (`open-finance-brasil`).
3. Ensure the `description` field contains relevant trigger keywords.

### Files not found

1. Verify `references/` exists alongside `SKILL.md`.
2. Check [references/INDEX.md](references/INDEX.md) for the complete inventory.
3. For missing OpenAPI specs, follow [references/openapi-consultation.md](references/openapi-consultation.md).

### Outdated information

1. Pull the latest `main` branch (updated daily by GitHub Actions).
2. Check the latest workflow run in **Actions → Auto-Docs Daily Sync**.
3. For manual local regeneration, switch to the `automatic` branch and run `cd auto-docs && npm run all` (see `auto-docs/README.md`).
4. Cross-check regulatory documents and timelines against official BCB / Portal do Desenvolvedor sources.

## Additional Resources

- **Agent Skills Specification**: https://agentskills.io/specification
- **AgenticSkills Directory**: https://agenticskills.io
- **Skill Repository**: https://github.com/Danil0ws/open-finance-brasil
- **Open Finance Brasil Portal**: https://openfinancebrasil.atlassian.net/wiki/spaces/OF
- **OpenAPI Specifications Repo**: https://github.com/OpenBanking-Brasil/all-services-repo
- **Participants Directory**: https://data.directory.openbankingbrasil.org.br/participants
- **Certification Repo (GitLab)**: https://gitlab.com/raidiam-conformance/open-finance/certification

## Support

1. Check [references/INDEX.md](references/INDEX.md) for available local content.
2. Check [references/REFERENCE.md](references/REFERENCE.md) and [references/CERTIFICATION.md](references/CERTIFICATION.md) for domain maps.
3. Consult the [Portal do Desenvolvedor](https://openfinancebrasil.atlassian.net/wiki/spaces/OF) or [all-services-repo](https://github.com/OpenBanking-Brasil/all-services-repo) for official upstream sources.
