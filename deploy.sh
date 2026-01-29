#!/bin/bash

# Script de Deploy Automático para VPS Hostinger
# Uso: ./deploy.sh seu-ip-da-vps

if [ -z "$1" ]; then
    echo "❌ Erro: Informe o IP da VPS"
    echo "Uso: ./deploy.sh SEU_IP_DA_VPS"
    exit 1
fi

VPS_IP=$1
VPS_USER="root"
PROJECT_DIR="/var/www/catalogo"

echo "🚀 Iniciando deploy para $VPS_IP..."

# Criar diretório na VPS
echo "📁 Criando diretório..."
ssh $VPS_USER@$VPS_IP "mkdir -p $PROJECT_DIR"

# Enviar arquivos
echo "📤 Enviando arquivos..."
rsync -avz --exclude 'node_modules' \
           --exclude '.git' \
           --exclude 'terminals' \
           --exclude '.DS_Store' \
           ./ $VPS_USER@$VPS_IP:$PROJECT_DIR/

# Instalar dependências e iniciar
echo "📦 Instalando dependências..."
ssh $VPS_USER@$VPS_IP << 'ENDSSH'
cd /var/www/catalogo
npm install --production
pm2 delete catalogo-biblioteca 2>/dev/null || true
pm2 start ecosystem.config.js
pm2 save
ENDSSH

echo "✅ Deploy concluído!"
echo "🌐 Acesse: http://$VPS_IP:3000"
echo ""
echo "📊 Para ver os logs:"
echo "   ssh $VPS_USER@$VPS_IP 'pm2 logs catalogo-biblioteca'"
