#!/bin/bash

# Script para mapear links externos nos arquivos markdown
# Gera relatórios JSON, MD e CSV

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

echo "🚀 Mapeando links externos..."
echo "=============================="

cd "$PROJECT_ROOT"

# Verificar dependências
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado"
    exit 1
fi

# Executar mapeador
node scripts/map-external-links.js

echo ""
echo "✅ Mapeamento concluído!"
echo "📁 Relatórios gerados:"
echo "   • data/link-mapping/link-mapping.json"
echo "   • data/link-mapping/link-mapping.md"
echo "   • data/link-mapping/link-mapping.csv"
echo "   • data/link-mapping/mapping-config.json"