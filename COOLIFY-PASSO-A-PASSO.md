# 🎯 Coolify - Passo a Passo Completo

## 📦 Parte 1: Preparar e Enviar para GitHub

### Execute no seu Mac:

```bash
cd /Users/joaopedro/Desktop/sitecatalogo
./git-commands.sh
```

Isso vai preparar tudo. Depois:

1. **Vá em**: https://github.com/new
2. **Nome**: `catalogo-biblioteca`
3. **Visibilidade**: Público ou Privado
4. **Clique**: "Create repository"

5. **Execute** (substitua SEU_USUARIO):

```bash
git remote add origin https://github.com/SEU_USUARIO/catalogo-biblioteca.git
git push -u origin main
```

✅ **Código no GitHub!**

---

## 🖥️ Parte 2: Deploy no Coolify

### Passo 1: Acessar Coolify

Acesse seu painel Coolify (algo como `coolify.upflower.com` ou pelo IP)

### Passo 2: Criar Nova Aplicação

1. Clique em **"+ New"** ou **"New Resource"**
2. Selecione **"Application"**
3. Escolha seu **servidor** (onde vai rodar)

### Passo 3: Conectar Repositório

1. **Source Type**: `GitHub` ou `GitLab`
2. Se for a primeira vez, autorize o Coolify a acessar seus repositórios
3. **Select Repository**: `catalogo-biblioteca`
4. **Branch**: `main`

### Passo 4: Configurações da Aplicação

Preencha os campos:

```yaml
General:
  Name: biblioteca
  Description: Catálogo Biblioteca Grupo MOAS
  
Build:
  Build Pack: Dockerfile
  Dockerfile Location: ./Dockerfile
  
Network:
  Port: 3000
  Port Mapping: 3000:3000
  
Domains:
  FQDN: biblioteca.upflower.com
  
Environment Variables:
  PORT: 3000
  NODE_ENV: production
  
Advanced:
  Auto Deploy: ✅ Enabled
  SSL Certificate: ✅ Let's Encrypt
  Health Check URL: /api/media?per_page=1
```

### Passo 5: Deploy

1. Clique em **"Save"**
2. Clique em **"Deploy"**
3. Aguarde o build (2-5 minutos)
4. Acompanhe os logs em tempo real

---

## ✅ Verificar Deploy

### No Coolify:

- Status deve estar **"Running"** (verde)
- SSL deve estar **"Active"**
- Logs devem mostrar: `🚀 Servidor rodando em http://localhost:3000`

### No Navegador:

Acesse: `https://biblioteca.upflower.com`

---

## 🔄 Fluxo de Trabalho (Depois de Configurado)

### Para fazer alterações:

```bash
# 1. Edite os arquivos no seu Mac
cd /Users/joaopedro/Desktop/sitecatalogo

# 2. Commit e push
git add .
git commit -m "Descrição da mudança"
git push

# 3. Aguarde 1-2 minutos
# O Coolify faz deploy automático! 🎉
```

---

## 📊 Monitoramento no Coolify

### Ver Logs
`Application` → `Logs` → Ver logs em tempo real

### Ver Métricas
`Application` → `Metrics` → CPU, RAM, Network

### Restart
`Application` → `Actions` → `Restart`

### Rebuild
`Application` → `Actions` → `Force Rebuild & Deploy`

---

## 🌐 Configurar DNS (Se Ainda Não Estiver)

Se o subdomínio `biblioteca.upflower.com` ainda não existir:

### Opção A: No Cloudflare/DNS Provider

Adicione um registro:
```
Type: CNAME
Name: biblioteca
Content: upflower.com
TTL: Auto
Proxy: Ativado
```

### Opção B: Se usar DNS da Hostinger

1. Painel Hostinger → **DNS/Nameservers**
2. Adicionar registro:
   ```
   Type: A
   Name: biblioteca
   Points to: IP_DA_SUA_VPS
   TTL: 3600
   ```

---

## 🔐 Segurança

O Coolify já cuida de:
- ✅ Firewall automático
- ✅ SSL/TLS (HTTPS)
- ✅ Isolamento de containers
- ✅ Variáveis de ambiente seguras

---

## 🆘 Problemas Comuns

### Build falha

**Causa**: Dockerfile com erro
**Solução**: Verifique os logs do build no Coolify

### Container inicia mas site não abre

**Causa**: Porta errada
**Solução**: Verifique se a porta é 3000 nas configurações

### SSL não funciona

**Causa**: DNS não propagado
**Solução**: Aguarde 1-2 horas após configurar DNS

### Auto deploy não funciona

**Causa**: Webhook não configurado
**Solução**: No Coolify, vá em Settings → Webhooks → Regenerate

---

## 📞 Suporte

- **Logs do Coolify**: Ver erros detalhados
- **Documentação Coolify**: https://coolify.io/docs
- **GitHub Issues**: Ver problemas conhecidos

---

## 🎊 Pronto!

Seu catálogo estará disponível 24/7 em:

**https://biblioteca.upflower.com**

Com deploy automático a cada push! 🚀
