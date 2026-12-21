#!/bin/bash

# Script para executar o módulo BCB (Banco Central do Brasil)
# Coleta normativos, feed RSS e informes do Open Finance

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
BCB_DIR="$PROJECT_ROOT/bcb"

echo "🚀 Executando módulo: BCB"
echo "========================="

# Verificar dependências
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado"
    exit 1
fi

cd "$BCB_DIR"

# Verificar se as dependências estão instaladas
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências do BCB..."
    npm install
fi

echo "🔄 Coletando dados do BCB e Open Finance..."
node src/index.js

echo ""
echo "✅ Módulo BCB concluído!"
echo "📁 Saída: bcb/files/ e bcb/markdown/"