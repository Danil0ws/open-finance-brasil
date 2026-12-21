#!/bin/bash

# Script para executar o módulo Participantes Open Finance
# Coleta /participants e o openid-configuration de cada servidor de autorização
# Saída: data/participants/

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

echo "🚀 Executando módulo: Participantes"
echo "==================================="

if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado"
    exit 1
fi

cd "$PROJECT_ROOT"

echo "🔄 Coletando participantes e openid-configuration..."
node participants/index.js

echo ""
echo "✅ Módulo Participantes concluído!"
echo "📁 Saída: data/participants/"
