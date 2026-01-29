# 🎯 COMO SUBIR NA HOSTINGER - GUIA SIMPLES

## Método 1️⃣: Automático (Recomendado)

### Passo 1: Configurar a VPS

```bash
# Conecte na VPS
ssh root@SEU_IP_DA_VPS

# Cole este comando dentro da VPS:
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash - && \
sudo apt install -y nodejs nginx && \
sudo npm install -g pm2 && \
sudo mkdir -p /var/www/catalogo && \
sudo chown -R $USER:$USER /var/www/catalogo && \
echo "✅ VPS configurada! Pode sair agora (digite exit)"
```

### Passo 2: Enviar projeto

```bash
# No seu Mac, execute:
cd /Users/joaopedro/Desktop/sitecatalogo
./deploy.sh SEU_IP_DA_VPS
```

### Passo 3: Configurar NGINX

```bash
# Conecte novamente na VPS:
ssh root@SEU_IP_DA_VPS

# Execute:
sudo tee /etc/nginx/sites-available/catalogo > /dev/null <<'EOF'
server {
    listen 80;
    server_name _;
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
EOF

sudo ln -s /etc/nginx/sites-available/catalogo /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl restart nginx
sudo ufw allow 'Nginx Full'
```

### ✅ PRONTO!

Acesse: `http://SEU_IP_DA_VPS`

---

## Método 2️⃣: Manual (Passo a Passo)

### 1. Conectar na VPS
```bash
ssh root@SEU_IP_DA_VPS
```

### 2. Instalar tudo necessário
```bash
# Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# PM2
sudo npm install -g pm2

# NGINX
sudo apt install -y nginx
```

### 3. Criar pasta do projeto
```bash
mkdir -p /var/www/catalogo
cd /var/www/catalogo
```

### 4. Enviar arquivos

**No seu Mac**, abra outro terminal:
```bash
cd /Users/joaopedro/Desktop/sitecatalogo
scp -r * root@SEU_IP_DA_VPS:/var/www/catalogo/
```

### 5. Instalar e iniciar

**De volta na VPS:**
```bash
cd /var/www/catalogo
npm install --production
pm2 start server.js --name catalogo
pm2 startup
pm2 save
```

### 6. Configurar NGINX

```bash
sudo nano /etc/nginx/sites-available/catalogo
```

Cole:
```
server {
    listen 80;
    server_name _;
    location / {
        proxy_pass http://localhost:3000;
    }
}
```

Salve: `Ctrl+O`, `Enter`, `Ctrl+X`

```bash
sudo ln -s /etc/nginx/sites-available/catalogo /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default
sudo systemctl restart nginx
```

### ✅ PRONTO!
Acesse: `http://SEU_IP_DA_VPS`

---

## 🔍 Comandos Úteis

```bash
# Ver se está rodando
pm2 status

# Ver logs
pm2 logs catalogo

# Reiniciar
pm2 restart catalogo

# Parar
pm2 stop catalogo
```

---

## ❓ Problemas?

### Não consigo conectar via SSH
```bash
# Use a senha ou chave SSH fornecida pela Hostinger
ssh -p 22 root@SEU_IP_DA_VPS
```

### Site não abre
```bash
# Na VPS, verifique:
pm2 status          # Servidor deve estar "online"
sudo nginx -t       # Deve retornar "ok"
sudo ufw status     # Porta 80 deve estar permitida
```

### Erro "EADDRINUSE"
```bash
# Matar processo na porta 3000
pm2 delete all
pm2 start server.js --name catalogo
```

---

## 🌐 Adicionar Domínio (Opcional)

1. No painel Hostinger, vá em **DNS/Nameservers**
2. Adicione registro A:
   - Tipo: `A`
   - Nome: `@` (ou `catalogo` para subdomínio)
   - Aponta para: `SEU_IP_DA_VPS`
3. Aguarde 1-2 horas
4. Acesse: `http://seu-dominio.com`

## 🔐 Adicionar SSL (HTTPS)

```bash
# Na VPS:
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d seu-dominio.com
```

Pronto! Seu site estará com HTTPS 🔒
