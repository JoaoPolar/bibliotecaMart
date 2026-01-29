# 🎯 COMECE AQUI - Deploy no Coolify

## ⚡ FORMA MAIS SIMPLES

### 📝 O que você precisa fazer:

1. **Subir código para GitHub** (5 minutos)
2. **Conectar no Coolify** (2 minutos)
3. **Aguardar deploy** (3 minutos)

**Total: 10 minutos** ⏱️

---

## 🚀 PASSO 1: GitHub (No seu Mac)

Abra o Terminal e execute:

```bash
cd /Users/joaopedro/Desktop/sitecatalogo
git init
git add .
git commit -m "Catálogo Biblioteca"
```

Agora vá em: **https://github.com/new**

- Nome: `catalogo-biblioteca`
- Clique em "Create repository"

Volte ao Terminal e execute (substitua SEU_USUARIO):

```bash
git remote add origin https://github.com/SEU_USUARIO/catalogo-biblioteca.git
git branch -M main
git push -u origin main
```

✅ **Código no GitHub!**

---

## 🖥️ PASSO 2: Coolify

### 1. Acesse seu Coolify
(Ex: `https://coolify.upflower.com` ou o que você usa)

### 2. Criar Aplicação

- Clique em **"+ New"** ou **"New Resource"**
- Escolha **"Application"**
- Selecione o **servidor** onde vai rodar

### 3. Conectar GitHub

- **Source**: GitHub
- **Repository**: `catalogo-biblioteca`
- **Branch**: `main`

### 4. Configurar

Preencha:

| Campo | Valor |
|-------|-------|
| **Name** | `biblioteca` |
| **Build Pack** | `Dockerfile` |
| **Port** | `3000` |
| **Domain** | `biblioteca.upflower.com` |

Marque:
- ✅ **Auto Deploy**
- ✅ **SSL Certificate (Let's Encrypt)**

### 5. Deploy

Clique em **"Deploy"** e aguarde 2-5 minutos

---

## ✅ PRONTO!

Acesse: **https://biblioteca.upflower.com**

---

## 🔄 Para Atualizar Depois

Sempre que quiser atualizar:

```bash
cd /Users/joaopedro/Desktop/sitecatalogo
# (faça suas alterações)
git add .
git commit -m "atualização"
git push
```

O Coolify faz deploy automático! 🚀

---

## 📚 Guias Disponíveis

- **COOLIFY-RAPIDO.md** ← Resumo de 3 passos
- **COOLIFY-PASSO-A-PASSO.md** ← Guia detalhado
- **COOLIFY-DEPLOY.md** ← Guia completo

---

## ❓ Dúvidas?

### O domínio não funciona?

Verifique se `biblioteca.upflower.com` está configurado no DNS:
- Tipo: `A` ou `CNAME`
- Aponta para: IP da VPS ou `upflower.com`

### Build falha?

Veja os logs no Coolify em tempo real.

### Servidor não inicia?

Verifique se a porta 3000 está correta nas configurações.

---

## 🎊 É isso!

Super simples com Coolify + GitHub!

Qualquer problema, veja os logs no Coolify.
