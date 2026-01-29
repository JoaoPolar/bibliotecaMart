# 🚀 Deploy Rápido - Hostinger VPS

## Resumo em 5 Passos

### 1️⃣ Conectar na VPS
```bash
ssh root@SEU_IP_DA_VPS
```

### 2️⃣ Instalar Node.js e PM2
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs nginx
sudo npm install -g pm2
```

### 3️⃣ Enviar projeto
```bash
# No seu Mac:
cd /Users/joaopedro/Desktop/sitecatalogo
scp -r * root@SEU_IP_DA_VPS:/var/www/catalogo/
```

### 4️⃣ Iniciar servidor na VPS
```bash
cd /var/www/catalogo
npm install --production
pm2 start server.js --name catalogo
pm2 startup
pm2 save
```

### 5️⃣ Configurar NGINX
```bash
sudo nano /etc/nginx/sites-available/catalogo
```

Cole isso:
```nginx
server {
    listen 80;
    server_name SEU_IP_OU_DOMINIO;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

Ative:
```bash
sudo ln -s /etc/nginx/sites-available/catalogo /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
sudo ufw allow 'Nginx Full'
```

## ✅ Pronto!

Acesse: `http://SEU_IP_DA_VPS`

---

## 🔄 Para Atualizar

```bash
# Na VPS:
cd /var/www/catalogo
# (fazer upload dos arquivos novos via SCP)
pm2 restart catalogo
```

## 📱 Ver Logs

```bash
pm2 logs catalogo
```
