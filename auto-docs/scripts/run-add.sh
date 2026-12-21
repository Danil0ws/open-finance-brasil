#!/bin/bash

# Script para executar o módulo add (Confluence → Markdown)
# Este script baixa páginas do Confluence do Open Finance Brasil

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
ADD_DIR="$PROJECT_ROOT/add"

echo "🚀 Executando módulo: add (Confluence → Markdown)"
echo "================================================"

# Verificar dependências
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado"
    exit 1
fi

cd "$ADD_DIR"

# Verificar se as dependências estão instaladas
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências do módulo add..."
    npm install
fi

# Executar o script principal
echo "🔄 Baixando páginas do Confluence..."
node index.js

echo ""
echo "✅ Módulo add concluído!"
echo "📁 Saída: add/openfinance_markdown/"