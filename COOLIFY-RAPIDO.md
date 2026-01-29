# ⚡ Deploy Coolify - GUIA ULTRARRÁPIDO

## 🎯 3 Passos Simples

### 1️⃣ Subir para o GitHub

```bash
cd /Users/joaopedro/Desktop/sitecatalogo
git init
git add .
git commit -m "Catálogo biblioteca"
```

Vá em https://github.com/new e crie um repo chamado `catalogo-biblioteca`

```bash
git remote add origin https://github.com/SEU_USUARIO/catalogo-biblioteca.git
git push -u origin main
```

### 2️⃣ No Coolify

1. **New Resource** → **Application**
2. **Select Source** → Escolha seu repo `catalogo-biblioteca`
3. Configure:
   ```
   Build Pack: Dockerfile
   Port: 3000
   Domain: biblioteca.upflower.com
   ```
4. **Deploy**

### 3️⃣ Aguardar 2-5 minutos

✅ Pronto! `https://biblioteca.upflower.com`

---

## 🔄 Atualizar Depois

```bash
git add .
git commit -m "update"
git push
```

Deploy automático! 🚀

---

## 📝 Configurações do Coolify

**Durante a criação da aplicação, preencha:**

| Campo | Valor |
|-------|-------|
| **Name** | biblioteca |
| **Build Pack** | Dockerfile |
| **Port** | 3000 |
| **Domain** | biblioteca.upflower.com |
| **Auto Deploy** | ✅ Ativado |
| **SSL** | ✅ Ativado |

---

## ❓ Problemas?

### Ver logs
No Coolify → Sua aplicação → **Logs**

### Refazer deploy
No Coolify → **Force Rebuild**

### Domínio não funciona
Verifique se `biblioteca.upflower.com` está apontando para o IP da VPS no DNS

---

**É isso! Super simples com Coolify** 🎉
