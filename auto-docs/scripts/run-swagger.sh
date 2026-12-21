#!/bin/bash

# Script para executar o módulo Swagger (OpenAPI → Markdown)
# Clona repositório e gera documentação

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
SWAGGER_DIR="$PROJECT_ROOT/swagger"

echo "🚀 Executando módulo: Swagger (OpenAPI → Markdown)"
echo "=================================================="

# Verificar dependências
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado"
    exit 1
fi

cd "$SWAGGER_DIR"

# Verificar se as dependências estão instaladas
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências..."
    npm install
fi

echo "🔄 Processando especificações OpenAPI/Swagger..."
echo "   • Clonando/atualizando repositório all-services-repo"
echo "   • Parseando arquivos YAML/JSON"
echo "   • Gerando documentação Markdown"
echo ""

node index.js

echo ""
echo "✅ Módulo Swagger concluído!"
echo "📁 Saída:"
echo "   • swagger/docs/llms.txt"
echo "   • swagger/docs/llms-full.txt"
echo "   • swagger/docs/*.md (arquivos individuais)"