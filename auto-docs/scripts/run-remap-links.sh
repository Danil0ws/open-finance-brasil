#!/bin/bash

# Script para remapear links externos para arquivos locais
# Substitui URLs por caminhos locais baseados em padrões conhecidos

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

echo "🚀 Remapeando links para caminhos locais..."
echo "============================================"

cd "$PROJECT_ROOT"

# Verificar dependências
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado"
    exit 1
fi

# Executar remapeador
node scripts/remap-links.js

echo ""
echo "✅ Remapeamento concluído!"
echo "📁 Relatórios gerados:"
echo "   • data/link-mapping/remapping-report.json"
echo "   • data/link-mapping/remapping-report.md"