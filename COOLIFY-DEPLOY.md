# 🚀 Deploy no Coolify - biblioteca.upflower.com

## 📋 Pré-requisitos

- ✅ Conta GitHub/GitLab
- ✅ Coolify configurado na sua VPS
- ✅ Domínio `upflower.com` gerenciado pelo Coolify

---

## 🎯 PASSO A PASSO SIMPLES

### 1️⃣ Criar Repositório no GitHub

**No seu Mac:**

```bash
cd /Users/joaopedro/Desktop/sitecatalogo

# Inicializar Git (se ainda não foi feito)
git init

# Adicionar todos os arquivos
git add .

# Primeiro commit
git commit -m "Deploy inicial do catálogo biblioteca"

# Criar repositório no GitHub
# Vá em: https://github.com/new
# Nome: catalogo-biblioteca
# Público ou Privado (tanto faz)

# Conectar e enviar
git remote add origin https://github.com/SEU_USUARIO/catalogo-biblioteca.git
git branch -M main
git push -u origin main
```

---

### 2️⃣ Configurar no Coolify

1. **Acesse seu Coolify** (ex: `https://coolify.upflower.com`)

2. **Clique em "New Resource"** → **"Application"**

3. **Configure o Application:**

   - **Source**: GitHub/GitLab
   - **Repository**: Selecione `catalogo-biblioteca`
   - **Branch**: `main`
   - **Build Pack**: `Dockerfile` (detecta automaticamente)
   
4. **Configurações Importantes:**

   ```
   Name: biblioteca
   
   Build Settings:
   - Build Pack: Dockerfile
   - Port: 3000
   
   Domain:
   - biblioteca.upflower.com
   
   Environment Variables:
   - PORT: 3000
   - NODE_ENV: production
   ```

5. **Clique em "Save" e depois "Deploy"**

---

### 3️⃣ Aguardar Deploy

O Coolify vai:
- ✅ Clonar o repositório
- ✅ Construir a imagem Docker
- ✅ Iniciar o container
- ✅ Configurar o domínio automaticamente
- ✅ Configurar SSL (Let's Encrypt)

Tempo: ~2-5 minutos

---

### 4️⃣ Acessar

🎉 **Pronto!** Acesse: `https://biblioteca.upflower.com`

---

## 🔄 Para Atualizar o Site

Basta fazer push para o GitHub:

```bash
cd /Users/joaopedro/Desktop/sitecatalogo

# Fazer alterações nos arquivos...

git add .
git commit -m "Atualização do catálogo"
git push

# O Coolify detecta e faz deploy automático! 🚀
```

---

## ⚙️ Configurações Opcionais no Coolify

### Variáveis de Ambiente

Se precisar adicionar variáveis:

```
PORT=3000
NODE_ENV=production
```

### Auto Deploy

- ✅ Ative "Auto Deploy" nas configurações
- O Coolify vai fazer deploy automático a cada push!

### SSL/HTTPS

- ✅ Coolify configura automaticamente com Let's Encrypt
- Só marcar a opção "Enable SSL"

### Health Checks

```
Health Check Path: /api/media?per_page=1
Health Check Method: GET
Health Check Port: 3000
```

---

## 🐛 Troubleshooting

### Ver logs no Coolify

1. Vá na sua aplicação
2. Clique em "Logs"
3. Veja logs em tempo real

### Rebuild manual

Se algo der errado:
1. No Coolify, clique em "Force Rebuild"
2. Aguarde o novo deploy

### Container não inicia

Verifique:
- Porta 3000 está correta no Dockerfile
- Variável PORT está configurada
- Logs de erro no Coolify

---

## 📊 Vantagens do Coolify

- ✅ Deploy automático no push
- ✅ SSL grátis e automático
- ✅ Rollback fácil (voltar versão anterior)
- ✅ Logs em tempo real
- ✅ Zero downtime deploys
- ✅ Gerenciamento de domínios integrado
- ✅ Health checks automáticos

---

## 🎯 Checklist Rápido

- [ ] Código no GitHub
- [ ] Dockerfile presente
- [ ] Coolify conectado ao GitHub
- [ ] Aplicação criada no Coolify
- [ ] Domínio configurado: `biblioteca.upflower.com`
- [ ] Deploy iniciado
- [ ] SSL ativado
- [ ] Site funcionando!

---

## 💡 Dica Pro

Configure **webhooks** no GitHub para deploy automático:

O Coolify já faz isso automaticamente quando você ativa "Auto Deploy"! 🎊

Qualquer `git push` vai fazer deploy instantaneamente.
