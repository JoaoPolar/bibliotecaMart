# 📚 Catálogo Biblioteca - Grupo MOAS

Sistema de catálogo e busca de arquivos da biblioteca do Grupo MOAS.

## 🌐 Deploy em Produção

### Deploy no Coolify (Recomendado)

**Veja o arquivo**: `START-HERE.md` para deploy em 10 minutos!

1. Subir código para GitHub
2. Conectar repositório no Coolify
3. Configurar domínio: `biblioteca.upflower.com`
4. Deploy automático! 🚀

**Guias disponíveis**:
- `START-HERE.md` - Comece aqui
- `COOLIFY-RAPIDO.md` - Resumo ultrarrápido
- `COOLIFY-PASSO-A-PASSO.md` - Guia completo
- `DEPLOY.md` - Deploy manual em VPS (sem Coolify)

---

## 🚀 Funcionalidades

- ✅ Integração com API REST do WordPress
- ✅ Sistema de busca em tempo real
- ✅ Filtros por tipo (imagens, vídeos, outros arquivos)
- ✅ Download direto de arquivos
- ✅ Visualização em grade ou lista
- ✅ Preview de imagens e vídeos
- ✅ Paginação automática
- ✅ Interface moderna e responsiva
- ✅ Estatísticas detalhadas de arquivos
- ✅ Thumbnails automáticos

## 📋 Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

## 🔧 Instalação

1. Instale as dependências:
```bash
npm install
```

## ▶️ Como Usar

1. Inicie o servidor:
```bash
npm start
```

2. Abra o navegador em:
```
http://localhost:3000
```

3. Para desenvolvimento com auto-reload:
```bash
npm run dev
```

## 🎯 Como Funciona

### Backend (Node.js + Express)
- Conecta com a API REST do WordPress (`/wp-json/wp/v2/media`)
- Processa e formata dados de mídia
- Suporta paginação e busca
- Cache eficiente de resultados

### Frontend (HTML/CSS/JavaScript)
- Interface responsiva e moderna
- Sistema de busca em tempo real
- Filtros dinâmicos por tipo de mídia
- Duas visualizações: Grade e Lista
- Preview automático de imagens

## 🔍 Endpoints da API

- `GET /api/media?page=1&per_page=100` - Lista mídia com paginação
- `GET /api/media?search=termo` - Busca por termo
- `GET /api/media/all` - Carrega todas as mídias (pode demorar)

## 🎨 Recursos da Interface

- **Busca**: Digite para filtrar arquivos por nome ou título
- **Filtros**: Filtre por Imagens, Vídeos ou Outros arquivos
- **Visualização**: Alterne entre visualização em Grade ou Lista
- **Preview**: Veja thumbnails de imagens e vídeos
- **Download**: Clique no botão de download em qualquer arquivo
- **Visualizar**: Abra imagens e vídeos em nova aba
- **Paginação**: Navegue entre páginas de resultados
- **Carregar Tudo**: Carrega todos os arquivos de uma vez

## 🛠️ Tecnologias Utilizadas

- **Backend**: Node.js, Express, Axios
- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **API**: WordPress REST API
- **Icons**: Font Awesome 6

## ⚙️ Configuração

Para mudar a API do WordPress, edite a constante no `server.js`:

```javascript
const API_BASE = 'https://biblioteca.grupomoas.com.br/wp-json/wp/v2/media';
```

## 📝 Notas

- O carregamento completo pode demorar alguns minutos dependendo da quantidade de arquivos
- A API do WordPress retorna 100 itens por página por padrão
- Imagens e vídeos mostram thumbnails automaticamente
- A visualização em grade é ideal para imagens

## 🤝 Contribuindo

Sinta-se à vontade para abrir issues ou enviar pull requests!

## 📄 Licença

MIT
