#!/bin/bash

# Script para executar scripts Python do módulo BCB
# Converte arquivos para Markdown

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
BCB_DIR="$PROJECT_ROOT/bcb"

echo "🚀 Executando scripts Python do módulo BCB"
echo "=========================================="

# Verificar dependências Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python3 não está instalado"
    exit 1
fi

cd "$BCB_DIR"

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
    pip install -r requirements.txt || echo "⚠️  Falha ao instalar dependências Python; a conversão pode falhar."
fi

# Executar conversão para Markdown
if [ -f "src/convert_to_markdown.py" ]; then
    echo "🔄 Convertendo arquivos para Markdown..."
    python3 src/convert_to_markdown.py --recursive
else
    echo "⚠️  Script convert_to_markdown.py não encontrado"
fi

# Executar OCR das imagens (opcional)
if ! python3 -c "import pytesseract, PIL" 2> /dev/null; then
    echo "⏭️  Pulando OCR de imagens (pytesseract/Pillow não instalados)."
elif [ -f "src/image_ocr.py" ]; then
    echo "🔄 Convertendo imagens para Markdown..."
    python3 src/image_ocr.py
else
    echo "⚠️  Script image_ocr.py não encontrado"
fi

echo ""
echo "✅ Scripts Python do BCB executados!"
echo "📁 Saída: bcb/markdown/"