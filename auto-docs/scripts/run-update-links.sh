#!/bin/bash

# Script para atualizar links usando mapeamento JSON
# Substitui URLs externas por caminhos locais

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

echo "🚀 Atualizando links nos arquivos markdown..."
echo "============================================="

cd "$PROJECT_ROOT"

# Verificar dependências
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado"
    exit 1
fi

# Executar atualizador
node scripts/update-links-from-mapping.js

echo ""
echo "✅ Links atualizados!"
echo "📁 Relatórios gerados:"
echo "   • data/link-mapping/links-updated-report.json"
echo "   • data/link-mapping/links-updated-report.md"