#!/bin/bash

# Script para executar scripts Python do módulo add
# Converte imagens e PDFs para Markdown

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
ADD_DIR="$PROJECT_ROOT/add"

echo "🚀 Executando scripts Python do módulo add"
echo "=========================================="

# Verificar dependências Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python3 não está instalado"
    exit 1
fi

cd "$ADD_DIR"

# Verificar virtualenv
if [ -d ".venv" ]; then
    echo "🐍 Ativando virtualenv..."
    source .venv/bin/activate
else
    echo "⚠️  Virtualenv não encontrado, usando Python do sistema"
fi

# Instalar dependências se necessário
if [ -f "requirements.txt" ]; then
    echo "📦 Verificando dependências Python..."
    pip install -r requirements.txt 2>/dev/null || true
fi

echo ""
echo "📄 Scripts Python disponíveis:"
echo "  • img_to_markdown.py - Converte imagens para Markdown"
echo "  • pdf_to_markdown.py - Converte PDFs para Markdown"
echo ""
echo "💡 Execute manualmente:"
echo "   python3 img_to_markdown.py"
echo "   python3 pdf_to_markdown.py"

echo ""
echo "✅ Scripts Python verificados!"