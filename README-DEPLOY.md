# 🚀 DEPLOY NA HOSTINGER VPS - RESUMO

## 📋 O QUE VOCÊ PRECISA

- ✅ IP da sua VPS Hostinger
- ✅ Senha de acesso SSH (fornecida pela Hostinger)
- ✅ Terminal/SSH aberto

---

## 🎯 MÉTODO RÁPIDO (5 Minutos)

### 1️⃣ Conectar na VPS

Abra o Terminal no Mac e digite:

```bash
ssh root@SEU_IP_DA_VPS
```

Digite a senha quando solicitado.

### 2️⃣ Copie e cole este comando COMPLETO na VPS:

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash - && sudo apt install -y nodejs nginx && sudo npm install -g pm2 && sudo mkdir -p /var/www/catalogo && sudo chown -R $USER:$USER /var/www/catalogo && echo "✅ Pronto! Digite 'exit' para sair"
```

### 3️⃣ Sair da VPS

```bash
exit
```

### 4️⃣ Enviar o projeto (no seu Mac)

```bash
cd /Users/joaopedro/Desktop/sitecatalogo
scp -r server.js package.json ecosystem.config.js public root@SEU_IP_DA_VPS:/var/www/catalogo/
```

### 5️⃣ Conectar novamente e iniciar

```bash
ssh root@SEU_IP_DA_VPS
cd /var/www/catalogo
npm install --production
pm2 start server.js --name catalogo
pm2 startup
pm2 save
```

### 6️⃣ Configurar NGINX (última etapa)

```bash
sudo bash -c 'cat > /etc/nginx/sites-available/catalogo <<EOF
server {
    listen 80;
    server_name _;
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host \$host;
    }
}
EOF'

sudo ln -sf /etc/nginx/sites-available/catalogo /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo systemctl restart nginx
sudo ufw allow 'Nginx Full'
```

### 🎊 PRONTO! 

Acesse no navegador: **`http://SEU_IP_DA_VPS`**

---

## 🔄 Para Atualizar Depois

```bash
# No Mac:
cd /Users/joaopedro/Desktop/sitecatalogo
scp -r server.js package.json public root@SEU_IP_DA_VPS:/var/www/catalogo/

# Na VPS:
ssh root@SEU_IP_DA_VPS
cd /var/www/catalogo
pm2 restart catalogo
```

---

## 📱 Comandos Úteis

```bash
# Ver se está funcionando
pm2 status

# Ver erros
pm2 logs catalogo

# Reiniciar
pm2 restart catalogo
```

---

## 🆘 AJUDA RÁPIDA

### Não sei meu IP da VPS
1. Entre no painel da Hostinger
2. Vá em "VPS" → Sua VPS
3. O IP está no topo da página

### Não sei a senha SSH
1. Painel Hostinger → VPS
2. "Alterar senha root"
3. Defina uma nova senha

### Site não abre
```bash
# Na VPS, execute:
pm2 logs catalogo
sudo systemctl status nginx
```

### Firewall bloqueando
```bash
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw status
```

---

## 🌟 DICA PRO

Use o **script automático** `deploy.sh`:

```bash
./deploy.sh SEU_IP_DA_VPS
```

Ele faz tudo automaticamente! 🚀
