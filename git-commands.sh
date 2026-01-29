#!/bin/bash

# Script para subir o projeto para o GitHub
# Execute este script no seu Mac

echo "🚀 Preparando projeto para GitHub..."

cd /Users/joaopedro/Desktop/sitecatalogo

# Inicializar Git
if [ ! -d .git ]; then
    git init
    echo "✅ Git inicializado"
fi

# Adicionar todos os arquivos
git add .

# Commit
git commit -m "Deploy inicial - Catálogo Biblioteca MOAS"

echo ""
echo "✅ Projeto pronto para enviar ao GitHub!"
echo ""
echo "📝 PRÓXIMOS PASSOS:"
echo ""
echo "1. Acesse: https://github.com/new"
echo "2. Nome do repositório: catalogo-biblioteca"
echo "3. Deixe público ou privado (tanto faz)"
echo "4. NÃO marque 'Initialize with README'"
echo "5. Clique em 'Create repository'"
echo ""
echo "6. Depois, execute estes comandos:"
echo ""
echo "   git remote add origin https://github.com/SEU_USUARIO/catalogo-biblioteca.git"
echo "   git push -u origin main"
echo ""
echo "7. Vá no Coolify e siga o COOLIFY-RAPIDO.md"
echo ""
