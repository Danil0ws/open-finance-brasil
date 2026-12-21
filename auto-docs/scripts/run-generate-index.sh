#!/bin/bash

# Script para gerar índice do acervo references/
# Cria INDEX.md com visão geral da estrutura

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

echo "🚀 Gerando índice do acervo references/"
echo "======================================="

cd "$PROJECT_ROOT"

# Verificar dependências
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado"
    exit 1
fi

# Executar gerador de índice
node scripts/generate-index.js

echo ""
echo "✅ Índice gerado!"
echo "📁 Saída: data/references/INDEX.md"