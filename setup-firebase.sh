#!/bin/bash

# ===== SETUP RÁPIDO DO FIREBASE =====
# Este script facilita a configuração do Firebase
# Uso: bash setup-firebase.sh

echo "🔐 Setup do Firebase Authentication - Runcross"
echo "================================================"
echo ""

# Verificar se arquivo de configuração existe
if [ ! -f "js/auth.js" ]; then
    echo "❌ Arquivo js/auth.js não encontrado!"
    exit 1
fi

echo "1️⃣  Acesse o Firebase Console:"
echo "   https://console.firebase.google.com"
echo ""

echo "2️⃣  Copie suas credenciais de:"
echo "   ⚙️  Configurações do Projeto → Seus apps → Config"
echo ""

echo "3️⃣  Abra o arquivo 'js/auth.js' em seu editor"
echo ""

echo "4️⃣  Localize esta seção:"
echo "   // ===== FIREBASE AUTHENTICATION CONFIG ====="
echo ""

echo "5️⃣  Substitua os placeholders pelas suas credenciais:"
echo "   - SUBSTITUA_POR_SEU_API_KEY"
echo "   - SUBSTITUA_POR_SEU_AUTH_DOMAIN"
echo "   - SUBSTITUA_POR_SEU_PROJECT_ID"
echo "   - SUBSTITUA_POR_SEU_STORAGE_BUCKET"
echo "   - SUBSTITUA_POR_SEU_MESSAGING_SENDER_ID"
echo "   - SUBSTITUA_POR_SEU_APP_ID"
echo ""

echo "6️⃣  No Firebase Console, ative:"
echo "   📧 Authentication → Google Sign-in"
echo "   ✅ Enable Google Sign-in"
echo ""

echo "7️⃣  Adicione seus domínios em:"
echo "   🌐 Google Sign-in → Web configuration"
echo "   Exemplo:"
echo "     - localhost:3000 (desenvolvimento)"
echo "     - seu-dominio.com (produção)"
echo ""

echo "✅ Setup concluído!"
echo ""
echo "Abra index.html no navegador para testar a autenticação."
echo ""
