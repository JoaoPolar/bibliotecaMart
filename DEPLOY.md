# 🚀 Guia de Deploy - VPS Hostinger

## Pré-requisitos

- VPS na Hostinger ativa
- Acesso SSH à VPS
- Domínio (opcional, mas recomendado)

## 📝 Passo a Passo

### 1. Conectar via SSH à sua VPS

```bash
ssh root@seu-ip-da-vps
# ou
ssh seu-usuario@seu-ip-da-vps
```

### 2. Atualizar o sistema e instalar dependências

```bash
# Atualizar pacotes
sudo apt update && sudo apt upgrade -y

# Instalar Node.js 18.x (LTS)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verificar instalação
node --version
npm --version

# Instalar PM2 (gerenciador de processos)
sudo npm install -g pm2

# Instalar NGINX (servidor web)
sudo apt install -y nginx

# Instalar Git
sudo apt install -y git
```

### 3. Criar diretório para o projeto

```bash
# Criar diretório
sudo mkdir -p /var/www/catalogo
sudo chown -R $USER:$USER /var/www/catalogo
cd /var/www/catalogo
```

### 4. Enviar o projeto para a VPS

**Opção A: Usando Git (Recomendado)**

```bash
# No seu computador, inicialize um repositório Git
cd /Users/joaopedro/Desktop/sitecatalogo
git init
git add .
git commit -m "Initial commit"

# Crie um repositório no GitHub/GitLab
# Depois faça push:
git remote add origin https://github.com/seu-usuario/catalogo-biblioteca.git
git push -u origin main

# Na VPS, clone o repositório
cd /var/www/catalogo
git clone https://github.com/seu-usuario/catalogo-biblioteca.git .
```

**Opção B: Usando SCP (transferência direta)**

```bash
# No seu computador Mac:
cd /Users/joaopedro/Desktop/sitecatalogo
scp -r * root@seu-ip-da-vps:/var/www/catalogo/
```

**Opção C: Usando SFTP (via FileZilla ou similar)**

1. Abra FileZilla
2. Conecte via SFTP: `sftp://seu-ip-da-vps`
3. Faça upload de todos os arquivos para `/var/www/catalogo/`

### 5. Instalar dependências na VPS

```bash
cd /var/www/catalogo
npm install --production
```

### 6. Configurar PM2 para manter o servidor rodando

```bash
# Iniciar o servidor com PM2
pm2 start ecosystem.config.js

# Configurar PM2 para iniciar automaticamente no boot
pm2 startup
# (Execute o comando que apareceu na tela)

# Salvar configuração atual
pm2 save

# Verificar status
pm2 status
pm2 logs catalogo-biblioteca
```

### 7. Configurar NGINX como Proxy Reverso

```bash
# Criar arquivo de configuração do NGINX
sudo nano /etc/nginx/sites-available/catalogo
```

Cole a seguinte configuração:

```nginx
server {
    listen 80;
    server_name seu-dominio.com www.seu-dominio.com;
    # ou use o IP: server_name seu-ip-da-vps;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Salve e saia (Ctrl+O, Enter, Ctrl+X)

```bash
# Ativar o site
sudo ln -s /etc/nginx/sites-available/catalogo /etc/nginx/sites-enabled/

# Testar configuração
sudo nginx -t

# Reiniciar NGINX
sudo systemctl restart nginx

# Habilitar NGINX no boot
sudo systemctl enable nginx
```

### 8. Configurar Firewall

```bash
# Permitir HTTP e HTTPS
sudo ufw allow 'Nginx Full'
sudo ufw allow OpenSSH
sudo ufw enable
```

### 9. (Opcional) Configurar SSL com Let's Encrypt

```bash
# Instalar Certbot
sudo apt install -y certbot python3-certbot-nginx

# Obter certificado SSL
sudo certbot --nginx -d seu-dominio.com -d www.seu-dominio.com

# Renovação automática já está configurada
```

## ✅ Verificar se está funcionando

Acesse no navegador:
- `http://seu-ip-da-vps` ou
- `http://seu-dominio.com`

## 🔧 Comandos Úteis PM2

```bash
# Ver status
pm2 status

# Ver logs
pm2 logs catalogo-biblioteca

# Reiniciar
pm2 restart catalogo-biblioteca

# Parar
pm2 stop catalogo-biblioteca

# Deletar
pm2 delete catalogo-biblioteca

# Monitorar em tempo real
pm2 monit
```

## 🔄 Atualizar o projeto

```bash
cd /var/www/catalogo

# Se estiver usando Git
git pull origin main
npm install --production
pm2 restart catalogo-biblioteca

# Se estiver usando SCP
# (fazer upload dos arquivos novamente)
pm2 restart catalogo-biblioteca
```

## 🐛 Solução de Problemas

### Servidor não inicia

```bash
# Ver logs de erro
pm2 logs catalogo-biblioteca --err

# Verificar se a porta está em uso
sudo lsof -i :3000

# Reiniciar PM2
pm2 restart all
```

### NGINX não funciona

```bash
# Ver logs do NGINX
sudo tail -f /var/log/nginx/error.log

# Testar configuração
sudo nginx -t

# Reiniciar NGINX
sudo systemctl restart nginx
```

### Firewall bloqueando

```bash
# Ver status do firewall
sudo ufw status

# Permitir porta 80 e 443
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
```

## 📊 Monitoramento

```bash
# Ver uso de recursos
pm2 monit

# Ver logs em tempo real
pm2 logs --lines 100

# Ver informações detalhadas
pm2 info catalogo-biblioteca
```

## 🔐 Segurança Adicional

```bash
# Criar usuário específico para o app (opcional)
sudo adduser catalogoapp
sudo usermod -aG www-data catalogoapp

# Ajustar permissões
sudo chown -R catalogoapp:www-data /var/www/catalogo
```

## 🌐 Configurar Domínio

1. No painel da Hostinger, vá em "Gerenciar DNS"
2. Adicione um registro A:
   - Tipo: A
   - Nome: @ (ou subdomínio)
   - Valor: IP da sua VPS
   - TTL: 3600

3. Aguarde propagação DNS (pode levar até 24h, geralmente 1-2h)

## 📱 Acesso Rápido

Depois de configurado, seu catálogo estará disponível em:
- `http://seu-dominio.com` (com domínio)
- `http://seu-ip-da-vps` (sem domínio)

## 🎯 Checklist Final

- [ ] Node.js instalado
- [ ] PM2 instalado e configurado
- [ ] Projeto enviado para `/var/www/catalogo`
- [ ] Dependências instaladas (`npm install`)
- [ ] PM2 rodando o servidor
- [ ] NGINX configurado
- [ ] Firewall configurado
- [ ] SSL configurado (opcional)
- [ ] Domínio apontando para VPS (opcional)

---

🎊 Seu catálogo estará no ar 24/7 com reinicialização automática!
