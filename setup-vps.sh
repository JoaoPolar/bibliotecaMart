#!/bin/bash

# Script para configurar a VPS pela primeira vez
# Execute este script DENTRO da VPS após conectar via SSH

echo "🔧 Configurando VPS para o Catálogo..."

# Atualizar sistema
echo "📦 Atualizando sistema..."
sudo apt update && sudo apt upgrade -y

# Instalar Node.js
echo "📦 Instalando Node.js..."
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Instalar PM2
echo "📦 Instalando PM2..."
sudo npm install -g pm2

# Instalar NGINX
echo "📦 Instalando NGINX..."
sudo apt install -y nginx

# Instalar Git (opcional)
echo "📦 Instalando Git..."
sudo apt install -y git

# Criar diretório do projeto
echo "📁 Criando diretórios..."
sudo mkdir -p /var/www/catalogo
sudo chown -R $USER:$USER /var/www/catalogo

# Configurar firewall
echo "🔒 Configurando firewall..."
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw --force enable

echo "✅ VPS configurada!"
echo ""
echo "Próximos passos:"
echo "1. Saia da VPS (digite 'exit')"
echo "2. No seu Mac, execute: ./deploy.sh SEU_IP_DA_VPS"
echo "3. Configure o NGINX conforme o DEPLOY.md"
