#!/bin/bash

# Script principal para executar todos os módulos em sequência
# Executa: add → bcb → certification → swagger → copy → process data

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Funções de logging
log_info() { echo -e "${BLUE}ℹ️  $1${NC}"; }
log_success() { echo -e "${GREEN}✅ $1${NC}"; }
log_warn() { echo -e "${YELLOW}⚠️  $1${NC}"; }
log_error() { echo -e "${RED}❌ $1${NC}"; }
log_step() { echo -e "\n${BLUE}━━━ $1 ━━━${NC}\n"; }

# Módulos com falha; a execução continua, mas termina com erro no final
FAILED=()

# Função para executar um script e tratar erros
run_script() {
    local script="$1"
    local description="$2"
    
    log_step "$description"
    
    if [ -f "$script" ]; then
        chmod +x "$script" 2>/dev/null || true
        if bash "$script"; then
            log_success "$description concluído!"
            return 0
        else
            log_error "Falha em: $description"
            FAILED+=("$description")
            return 1
        fi
    else
        log_error "Script não encontrado: $script"
        FAILED+=("$description")
        return 1
    fi
}

# Banner inicial
echo ""
echo "╔══════════════════════════════════════════════════════════════════╗"
echo "║           AUTO-DOCS - EXECUÇÃO COMPLETA DOS MÓDULOS              ║"
echo "╚══════════════════════════════════════════════════════════════════╝"
echo ""
echo "📅 Data: $(date '+%d/%m/%Y %H:%M:%S')"
echo "📁 Projeto: $PROJECT_ROOT"
echo ""

# Verificar dependências básicas
log_info "Verificando dependências..."

if ! command -v node &> /dev/null; then
    log_error "Node.js não está instalado"
    exit 1
fi

if ! command -v python3 &> /dev/null; then
    log_warn "Python3 não encontrado (alguns scripts podem falhar)"
fi

log_success "Dependências básicas verificadas"
echo ""

# ========== FASE 1: COLETA DE DADOS ==========
echo "═══════════════════════════════════════════════════════════════════"
echo "  FASE 1: COLETA DE DADOS"
echo "═══════════════════════════════════════════════════════════════════"

# Módulos de coleta
COLLECT_MODULES=(
    "add"
    "bcb"
    "bcb-python"
    "certification"
    "swagger"
    "participants"
)

for module in "${COLLECT_MODULES[@]}"; do
    module_script="$SCRIPT_DIR/run-${module}.sh"
    
    case "$module" in
        "add")
            run_script "$module_script" "Módulo ADD (Confluence → Markdown)" || true
            ;;
        "bcb")
            run_script "$module_script" "Módulo BCB (Banco Central)" || true
            ;;
        "bcb-python")
            run_script "$module_script" "Conversão BCB (HTML/PDF → Markdown)" || true
            ;;
        "certification")
            run_script "$module_script" "Módulo Certification (GitLab)" || true
            ;;
        "swagger")
            run_script "$module_script" "Módulo Swagger (OpenAPI → Markdown)" || true
            ;;
        "participants")
            run_script "$module_script" "Módulo Participantes (Open Finance)" || true
            ;;
    esac
    
    echo ""
done

# ========== FASE 2: CONSOLIDAÇÃO ==========
echo "═══════════════════════════════════════════════════════════════════"
echo "  FASE 2: CONSOLIDAÇÃO"
echo "═══════════════════════════════════════════════════════════════════"

log_step "CÓPIA PARA DATA/"
log_info "Copiando arquivos processados para data/..."

cd "$PROJECT_ROOT"
if node scripts/run.js 2>&1; then
    log_success "Cópia para data/ concluída com sucesso!"
else
    log_error "Falha ao copiar para data/"
    exit 1
fi
echo ""

# ========== FASE 3: PROCESSAMENTO DE DADOS ==========
echo "═══════════════════════════════════════════════════════════════════"
echo "  FASE 3: PROCESSAMENTO DE DADOS"
echo "═══════════════════════════════════════════════════════════════════"

# Scripts de processamento
PROCESS_SCRIPTS=(
    "generate-index"
    "map-external-links"
    "remap-links"
    "update-links"
    "copy_skills"
)

for script in "${PROCESS_SCRIPTS[@]}"; do
    script_file="$SCRIPT_DIR/run-${script}.sh"
    
    case "$script" in
        "generate-index")
            run_script "$script_file" "Gerar Índice do Acervo" || true
            ;;
        "map-external-links")
            run_script "$script_file" "Mapear Links Externos" || true
            ;;
        "remap-links")
            run_script "$script_file" "Remapear Links" || true
            ;;
        "update-links")
            run_script "$script_file" "Atualizar Links" || true
            ;;
        "copy_skills")
            run_script "$script_file" "Copia Realizada" || true
            ;;
    esac
    
    echo ""
done

# ========== FASE 4: COMPACTAÇÃO DA PASTA DATA ==========
echo "═══════════════════════════════════════════════════════════════════"
echo "  FASE 4: COMPACTAÇÃO DA PASTA DATA"
echo "═══════════════════════════════════════════════════════════════════"

log_step "COMPACTANDO PASTA DATA/"

# A pasta data/ fica um nível acima do diretório scripts/
DATA_DIR="$SCRIPT_DIR/../data"
TODAY="$(date '+%Y-%m-%d')"
ZIP_NAME="data-${TODAY}.zip"
ZIP_PATH="$SCRIPT_DIR/../${ZIP_NAME}"

if [ -d "$DATA_DIR" ]; then
    log_info "Gerando arquivo: $ZIP_NAME"

    # Remove zip anterior com a mesma data (se existir) para evitar acúmulo
    rm -f "$ZIP_PATH" 2>/dev/null || true

    if command -v zip &> /dev/null; then
        # Compacta o conteúdo da pasta data/ preservando a estrutura interna
        # -r: recursivo | -q: silencioso | -x: exclui arquivos indesejados
        (cd "$DATA_DIR/.." && zip -r -q "$ZIP_NAME" "data" -x "*.DS_Store")
        if [ -f "$ZIP_PATH" ]; then
            log_success "Pasta data/ compactada em: $ZIP_NAME"
        else
            log_error "Falha ao gerar o zip da pasta data/"
        fi
    else
        log_error "Comando 'zip' não encontrado. Instale-o para gerar o arquivo compactado."
    fi
else
    log_error "Pasta data/ não encontrada em: $DATA_DIR"
fi
echo ""

# ========== RESUMO FINAL ==========
echo "╔══════════════════════════════════════════════════════════════════╗"
echo "║                    EXECUÇÃO CONCLUÍDA                            ║"
echo "╚══════════════════════════════════════════════════════════════════╝"
echo ""
echo "📁 Arquivos gerados:"
echo "   • add/openfinance_markdown/       - Documentação do Confluence"
echo "   • bcb/files/ e bcb/markdown/      - Normativos do BCB"
echo "   • certification/data-simple/      - Work items e wikis do GitLab"
echo "   • swagger/docs/                   - Documentação OpenAPI"
echo "   • data/participants/              - Participantes e openid-configuration"
echo "   • data/                           - Consolidação final"
echo ""
echo "📄 Relatórios gerados:"
echo "   • data/references/INDEX.md        - Índice do acervo"
echo "   • data/link-mapping/              - Relatórios de links"
echo ""
echo "📦 Pacote compactado:"
echo "   • ${ZIP_NAME}                     - Conteúdo da pasta data/"
echo ""
if [ ${#FAILED[@]} -gt 0 ]; then
    for name in "${FAILED[@]}"; do
        log_error "Falhou: $name"
        if [ -n "$GITHUB_ACTIONS" ]; then echo "::error::Falha em: $name"; fi
    done
    exit 1
fi

log_success "Todos os módulos foram executados!"
