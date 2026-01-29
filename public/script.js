const API_URL = 'http://localhost:3000/api';
let allItems = [];
let displayedItems = [];
let currentPage = 1;
let totalPages = 1;
let currentFilter = 'all';
let currentViewMode = 'list';

// Elementos do DOM
const catalog = document.getElementById('catalog');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');
const searchInput = document.getElementById('searchInput');
const imageCount = document.getElementById('imageCount');
const videoCount = document.getElementById('videoCount');
const fileCount = document.getElementById('fileCount');
const totalCount = document.getElementById('totalCount');
const refreshBtn = document.getElementById('refreshBtn');
const loadAllBtn = document.getElementById('loadAllBtn');
const filterBtns = document.querySelectorAll('.filter-btn');
const pagination = document.getElementById('pagination');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pageInfo = document.getElementById('pageInfo');
const viewMode = document.getElementById('viewMode');

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    loadMedia();
    setupEventListeners();
});

function setupEventListeners() {
    searchInput.addEventListener('input', debounce(filterItems, 300));
    refreshBtn.addEventListener('click', () => loadMedia(currentPage));
    loadAllBtn.addEventListener('click', loadAllMedia);
    prevBtn.addEventListener('click', () => loadMedia(currentPage - 1));
    nextBtn.addEventListener('click', () => loadMedia(currentPage + 1));
    
    viewMode.addEventListener('change', (e) => {
        currentViewMode = e.target.value;
        if (currentViewMode === 'grid') {
            catalog.classList.add('grid-view');
        } else {
            catalog.classList.remove('grid-view');
        }
        renderCatalog(displayedItems);
    });
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            filterItems();
        });
    });
}

async function loadMedia(page = 1) {
    showLoading();
    hideError();
    
    try {
        const response = await fetch(`${API_URL}/media?page=${page}&per_page=100`);
        const data = await response.json();
        
        if (data.success) {
            displayedItems = data.items;
            currentPage = data.pagination.page;
            totalPages = data.pagination.totalPages;
            
            renderCatalog(displayedItems);
            updatePagination();
            updateStats(displayedItems);
        } else {
            showError(data.error);
        }
    } catch (err) {
        showError('Erro ao carregar catálogo: ' + err.message);
    } finally {
        hideLoading();
    }
}

async function loadAllMedia() {
    if (!confirm('Isso vai carregar TODOS os arquivos da biblioteca. Pode demorar alguns minutos. Deseja continuar?')) {
        return;
    }
    
    showLoading();
    hideError();
    loadAllBtn.disabled = true;
    loadAllBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Carregando...';
    pagination.style.display = 'none';
    
    try {
        const response = await fetch(`${API_URL}/media/all`);
        const data = await response.json();
        
        if (data.success) {
            allItems = data.items;
            displayedItems = data.items;
            renderCatalog(displayedItems);
            updateStats(displayedItems);
            alert(`✅ Catálogo completo carregado! ${data.total} arquivos encontrados.`);
        } else {
            showError(data.error);
        }
    } catch (err) {
        showError('Erro ao carregar tudo: ' + err.message);
    } finally {
        hideLoading();
        loadAllBtn.disabled = false;
        loadAllBtn.innerHTML = '<i class="fas fa-download"></i> Carregar Tudo';
    }
}

function renderCatalog(items) {
    if (!items || items.length === 0) {
        catalog.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-folder-open"></i>
                <p>Nenhum item encontrado</p>
            </div>
        `;
        return;
    }
    
    catalog.innerHTML = items.map(item => {
        const icon = getIcon(item);
        const isImage = item.mediaType === 'image';
        const isVideo = item.mediaType === 'video';
        
        return `
            <div class="catalog-item" 
                 data-type="${item.mediaType}" 
                 data-name="${item.fileName.toLowerCase()}" 
                 data-title="${item.title.toLowerCase()}">
                ${isImage || isVideo ? `
                    <img src="${item.thumbnail}" 
                         alt="${item.alt || item.title}" 
                         class="item-thumbnail"
                         loading="lazy"
                         onerror="this.style.display='none'">
                ` : ''}
                <div class="item-content">
                    <div style="display: flex; align-items: center; width: 100%;">
                        <div class="item-icon ${item.mediaType}">
                            <i class="${icon}"></i>
                        </div>
                        <div class="item-info">
                            <div class="item-name">${item.title}</div>
                            <div class="item-path">${item.fileName}</div>
                        </div>
                    </div>
                    <div class="item-meta">
                        <div class="item-size">${item.fileSize}</div>
                        <div class="item-date">${item.date}</div>
                        ${item.width ? `<div>${item.width}x${item.height}px</div>` : ''}
                    </div>
                    <div class="item-actions">
                        <a href="${item.url}" target="_blank" class="item-action">
                            <i class="fas fa-download"></i> Download
                        </a>
                        ${isImage || isVideo ? `
                            <a href="${item.url}" target="_blank" class="item-action" style="background: var(--success);">
                                <i class="fas fa-eye"></i> Ver
                            </a>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function getIcon(item) {
    const type = item.mediaType;
    
    if (type === 'image') {
        return 'fas fa-file-image';
    }
    
    if (type === 'video') {
        return 'fas fa-file-video';
    }
    
    const ext = item.extension?.toLowerCase();
    const iconMap = {
        '.pdf': 'fas fa-file-pdf',
        '.doc': 'fas fa-file-word',
        '.docx': 'fas fa-file-word',
        '.xls': 'fas fa-file-excel',
        '.xlsx': 'fas fa-file-excel',
        '.zip': 'fas fa-file-archive',
        '.rar': 'fas fa-file-archive',
        '.mp3': 'fas fa-file-audio',
        '.wav': 'fas fa-file-audio',
        '.txt': 'fas fa-file-alt',
    };
    
    return iconMap[ext] || 'fas fa-file';
}

function updatePagination() {
    if (totalPages <= 1) {
        pagination.style.display = 'none';
        return;
    }
    
    pagination.style.display = 'flex';
    pageInfo.textContent = `Página ${currentPage} de ${totalPages}`;
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
}

function updateStats(items) {
    const images = items.filter(item => item.mediaType === 'image').length;
    const videos = items.filter(item => item.mediaType === 'video').length;
    const others = items.filter(item => item.mediaType !== 'image' && item.mediaType !== 'video').length;
    
    imageCount.textContent = images;
    videoCount.textContent = videos;
    fileCount.textContent = others;
    totalCount.textContent = items.length;
}

function filterItems() {
    const searchTerm = searchInput.value.toLowerCase();
    const items = document.querySelectorAll('.catalog-item');
    let visibleCount = 0;
    
    items.forEach(item => {
        const name = item.dataset.name;
        const title = item.dataset.title;
        const type = item.dataset.type;
        
        const matchesSearch = name.includes(searchTerm) || title.includes(searchTerm);
        const matchesFilter = currentFilter === 'all' || type === currentFilter;
        
        if (matchesSearch && matchesFilter) {
            item.classList.remove('hidden');
            visibleCount++;
        } else {
            item.classList.add('hidden');
        }
    });
    
    // Mostra mensagem se nenhum resultado
    if (visibleCount === 0 && items.length > 0) {
        catalog.insertAdjacentHTML('beforeend', `
            <div class="empty-state" id="noResults">
                <i class="fas fa-search"></i>
                <p>Nenhum resultado encontrado para "${searchInput.value}"</p>
            </div>
        `);
    } else {
        const noResults = document.getElementById('noResults');
        if (noResults) noResults.remove();
    }
}

function showLoading() {
    loading.style.display = 'block';
    catalog.style.display = 'none';
}

function hideLoading() {
    loading.style.display = 'none';
    catalog.style.display = currentViewMode === 'grid' ? 'grid' : 'block';
}

function showError(message) {
    errorMessage.textContent = message;
    error.style.display = 'flex';
}

function hideError() {
    error.style.display = 'none';
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
