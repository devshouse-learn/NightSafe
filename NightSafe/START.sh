#!/bin/bash

# 🌙 NightSafe - Script de Inicio
# Este script inicia automáticamente la aplicación

echo "╔══════════════════════════════════════════════════════════╗"
echo "║                                                          ║"
echo "║              🌙 NIGHTSAFE - SEGURIDAD NOCTURNA 🌙        ║"
echo "║                                                          ║"
echo "╚══════════════════════════════════════════════════════════╝"
echo ""

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado"
    echo "📥 Descárgalo desde: https://nodejs.org"
    exit 1
fi

echo "✅ Node.js detectado: $(node --version)"
echo ""

# Navegar al directorio
cd /Users/macmini/Documents/Devshouse/NightSafe

# Verificar si package.json existe
if [ ! -f "package.json" ]; then
    echo "❌ package.json no encontrado"
    exit 1
fi

# Instalar dependencias si node_modules no existe
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependencias..."
    npm install
    echo ""
fi

echo "🚀 Iniciando NightSafe..."
echo "📱 Se abrirá en: http://localhost:3000"
echo ""
echo "💡 Presiona Ctrl+C para detener el servidor"
echo ""

# Iniciar la aplicación
npm start
