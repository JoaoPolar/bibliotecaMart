# ✅ Checklist de Deploy - Coolify

Use esta lista para não esquecer nada!

---

## 📝 ANTES DO DEPLOY

- [ ] Código funcionando localmente (`npm start`)
- [ ] Arquivos criados:
  - [ ] `Dockerfile` ✅ (já criado)
  - [ ] `.dockerignore` ✅ (já criado)
  - [ ] `.gitignore` ✅ (já criado)

---

## 🐙 GITHUB

- [ ] Conta GitHub criada
- [ ] Criar repositório novo:
  - [ ] Nome: `catalogo-biblioteca`
  - [ ] Visibilidade: Público ou Privado
  - [ ] NÃO inicializar com README
- [ ] Executar comandos Git:
  ```bash
  cd /Users/joaopedro/Desktop/sitecatalogo
  git init
  git add .
  git commit -m "Deploy inicial"
  git remote add origin https://github.com/SEU_USUARIO/catalogo-biblioteca.git
  git push -u origin main
  ```
- [ ] Verificar que o código está no GitHub

---

## 🖥️ COOLIFY

### Criar Aplicação

- [ ] Acessar Coolify
- [ ] Clicar em "New Resource" → "Application"
- [ ] Selecionar servidor de destino

### Conectar Source

- [ ] Source Type: GitHub
- [ ] Autorizar Coolify (se primeira vez)
- [ ] Selecionar repositório: `catalogo-biblioteca`
- [ ] Branch: `main`

### Configurações

- [ ] **Name**: `biblioteca`
- [ ] **Build Pack**: `Dockerfile`
- [ ] **Port**: `3000`
- [ ] **Domain**: `biblioteca.upflower.com`
- [ ] **Auto Deploy**: ✅ Ativado
- [ ] **SSL**: ✅ Let's Encrypt

### Environment Variables

- [ ] Adicionar variável `PORT` = `3000`
- [ ] Adicionar variável `NODE_ENV` = `production`

### Deploy

- [ ] Clicar em "Save"
- [ ] Clicar em "Deploy"
- [ ] Acompanhar logs do build
- [ ] Aguardar status "Running"

---

## 🌐 DNS

- [ ] Verificar se `biblioteca.upflower.com` existe no DNS
- [ ] Se não existir, criar registro:
  - Tipo: `A` ou `CNAME`
  - Nome: `biblioteca`
  - Valor: IP da VPS ou `upflower.com`
  - TTL: 3600
- [ ] Aguardar propagação (1-2 horas máximo)

---

## ✅ VERIFICAÇÃO FINAL

- [ ] Build completado com sucesso
- [ ] Container está "Running"
- [ ] SSL está "Active" 
- [ ] Acessar `https://biblioteca.upflower.com`
- [ ] Site carrega corretamente
- [ ] Busca funciona
- [ ] Filtros funcionam
- [ ] Download funciona

---

## 🎯 TESTE DE FUNCIONALIDADE

Após deploy, teste:

- [ ] Página inicial carrega
- [ ] Imagens aparecem
- [ ] Sistema de busca funciona
- [ ] Filtros funcionam (Imagens, Vídeos, Outros)
- [ ] Paginação funciona
- [ ] Botão "Carregar Tudo" funciona
- [ ] Downloads funcionam
- [ ] Botão "Ver" funciona

---

## 🔄 PÓS-DEPLOY

### Configurações Recomendadas

- [ ] Ativar backup automático (se disponível)
- [ ] Configurar alertas (opcional)
- [ ] Anotar URL do webhook (para CI/CD futura)

### Documentação

- [ ] Anotar URL final: `https://biblioteca.upflower.com`
- [ ] Salvar credenciais de acesso
- [ ] Documentar fluxo de atualização

---

## 📊 MONITORAMENTO CONTÍNUO

Verifique regularmente:

- [ ] Status da aplicação (deve estar "Running")
- [ ] Uso de recursos (CPU, RAM)
- [ ] Logs de erro
- [ ] Tempo de resposta

---

## 🎉 TUDO PRONTO!

Se todos os itens estão marcados, seu catálogo está no ar! 🚀

**URL**: https://biblioteca.upflower.com

---

## 🔄 ATUALIZAÇÃO FUTURA

Quando quiser atualizar:

```bash
cd /Users/joaopedro/Desktop/sitecatalogo
# (fazer alterações)
git add .
git commit -m "update"
git push
```

Deploy automático em 1-2 minutos! ✨
