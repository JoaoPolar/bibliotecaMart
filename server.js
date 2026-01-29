const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const API_BASE = 'https://biblioteca.grupomoas.com.br/wp-json/wp/v2/media';

// Função para buscar mídia da API REST do WordPress
async function fetchMedia(page = 1, perPage = 100, search = '') {
  try {
    const params = {
      per_page: perPage,
      page: page,
      orderby: 'date',
      order: 'desc'
    };
    
    if (search) {
      params.search = search;
    }
    
    const response = await axios.get(API_BASE, { params });
    
    // Pega o total de páginas do header
    const totalPages = parseInt(response.headers['x-wp-totalpages']) || 1;
    const totalItems = parseInt(response.headers['x-wp-total']) || 0;
    
    const items = response.data.map(item => {
      const fileUrl = item.source_url || '';
      const fileName = path.basename(fileUrl);
      const extension = path.extname(fileName).toLowerCase();
      
      // Extrai informações úteis
      return {
        id: item.id,
        title: item.title?.rendered || fileName,
        fileName: fileName,
        url: fileUrl,
        date: new Date(item.date).toLocaleDateString('pt-BR'),
        dateTime: item.date,
        mimeType: item.mime_type || '',
        mediaType: item.media_type || 'file',
        extension: extension,
        fileSize: formatFileSize(item.media_details?.filesize),
        fileSizeBytes: item.media_details?.filesize || 0,
        width: item.media_details?.width || null,
        height: item.media_details?.height || null,
        thumbnail: item.media_details?.sizes?.thumbnail?.source_url || fileUrl,
        medium: item.media_details?.sizes?.medium?.source_url || fileUrl,
        alt: item.alt_text || '',
        description: item.description?.rendered || '',
        author: item.author || 0
      };
    });
    
    return {
      items,
      pagination: {
        page,
        perPage,
        totalPages,
        totalItems
      }
    };
  } catch (error) {
    console.error('Erro ao buscar mídia:', error.message);
    throw error;
  }
}

// Função para buscar todas as mídias (todas as páginas)
async function fetchAllMedia() {
  try {
    const firstPage = await fetchMedia(1, 100);
    const allItems = [...firstPage.items];
    const totalPages = firstPage.pagination.totalPages;
    
    // Busca todas as páginas restantes
    const promises = [];
    for (let page = 2; page <= totalPages; page++) {
      promises.push(fetchMedia(page, 100));
    }
    
    const results = await Promise.all(promises);
    results.forEach(result => {
      allItems.push(...result.items);
    });
    
    return allItems;
  } catch (error) {
    console.error('Erro ao buscar todas as mídias:', error.message);
    throw error;
  }
}

// Formata tamanho de arquivo
function formatFileSize(bytes) {
  if (!bytes) return '-';
  
  const sizes = ['B', 'KB', 'MB', 'GB'];
  if (bytes === 0) return '0 B';
  
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
}

// Endpoint para listar mídia com paginação
app.get('/api/media', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.per_page) || 100;
    const search = req.query.search || '';
    
    const result = await fetchMedia(page, perPage, search);
    res.json({ success: true, ...result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Endpoint para buscar toda a mídia
app.get('/api/media/all', async (req, res) => {
  try {
    const items = await fetchAllMedia();
    res.json({ 
      success: true, 
      items, 
      total: items.length 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📚 API WordPress: ${API_BASE}`);
});
