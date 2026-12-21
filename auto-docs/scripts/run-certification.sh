#!/bin/bash

# Script para executar o módulo Certification (GitLab)
# Coleta work items e wikis do repositório de certificação

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
CERT_DIR="$PROJECT_ROOT/certification"

echo "🚀 Executando módulo: Certification (GitLab)"
echo "============================================"

# Verificar dependências
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado"
    exit 1
fi

# Verificar token do GitLab
if [ -z "$GITLAB_TOKEN" ]; then
    echo "⚠️  ATENÇÃO: Variável de ambiente GITLAB_TOKEN não definida!"
    echo "   Configure com: export GITLAB_TOKEN=seu-token"
    echo "   O script pode falhar sem o token."
fi

cd "$CERT_DIR"

# Verificar se as dependências estão instaladas
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências..."
    npm install
fi

echo ""
echo "📋 Opções disponíveis:"
echo "   1. work-items - Baixar work items do GitLab"
echo "   2. wikis     - Baixar wikis do GitLab"
echo ""

# Argumento opcional para modo de execução
MODE="${1:-work-items}"
case "$MODE" in
    work-items|wikis)
        echo "🔄 Executando modo: $MODE"
        node scraper-simples.js "$MODE"
        ;;
    *)
        echo "❌ Modo desconhecido: $MODE"
        echo "   Use: ./run-certification.sh [work-items|wikis]"
        exit 1
        ;;
esac

echo ""
echo "✅ Módulo Certification concluído!"
echo "📁 Saída: certification/data-simple/"