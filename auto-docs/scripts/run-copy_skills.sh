#!/bin/bash

# Script para atualizar links usando mapeamento JSON
# Substitui URLs externas por caminhos locais

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

echo "🚀 Atualizando links nos arquivos markdown..."
echo "============================================="

if [ "${CI:-}" = "true" ] || [ "${GITHUB_ACTIONS:-}" = "true" ]; then
    echo "⏭️  Pulando copy_skills.js em ambiente de CI."
    exit 0
fi

cd "$PROJECT_ROOT"

# Verificar dependências
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado"
    exit 1
fi

# Executar atualizador
node scripts/copy_skills.js

echo ""
echo "✅ Copiado com sucesso!"