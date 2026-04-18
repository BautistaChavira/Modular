#!/bin/bash

# 🚀 Script para subir PetConnect a GitHub y Snack

echo "🐾 PetConnect - Preparando para GitHub y Snack"
echo "=============================================="

# Verificar si git está inicializado
if [ ! -d ".git" ]; then
    echo "📝 Inicializando repositorio git..."
    git init
    git add .
    git commit -m "🎉 Initial commit - PetConnect responsive app

✨ Features:
- 📱 Fully responsive interface (phones, tablets, web)
- 🎨 Modern UI with reusable components
- 🧭 Complete navigation (5 screens)
- 💬 Real-time chat
- 🔍 User search
- 👤 Profile management
- 🐾 Pet management

🛠️ Tech Stack:
- React Native + Expo
- TypeScript
- React Navigation
- Responsive design system

📦 Ready for Snack import!"
else
    echo "✅ Repositorio git ya existe"
fi

echo ""
echo "📋 Próximos pasos:"
echo "1. Crea un repositorio en GitHub: https://github.com/new"
echo "2. Copia la URL del repositorio"
echo "3. Ejecuta:"
echo "   git remote add origin [URL_DE_TU_REPO]"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "4. Importa a Snack:"
echo "   Ve a https://snack.expo.dev"
echo "   Click 'Import GitHub'"
echo "   Pega tu URL de GitHub"
echo ""
echo "🎉 ¡Listo para compartir!"
echo ""
echo "📚 Documentación:"
echo "- README_SNACK.md - Guía completa"
echo "- SNACK_IMPORT.md - Pasos detallados"
echo "- snack.json - Configuración Snack"