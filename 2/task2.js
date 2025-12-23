let allNews = [];
let filteredNews = [];
let currentPage = 1;
const newsPerPage = 5;

document.addEventListener('DOMContentLoaded', function() {
    loadNews();
    
    document.getElementById('newsSearch').addEventListener('input', filterNews);
    document.querySelector('.close').addEventListener('click', closeModal);
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('modal');
        if (e.target === modal) {
            closeModal();
        }
    });
});

function loadNews() {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', 'ajax.php', true);
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    
    xhr.onload = function() {
        if (xhr.status === 200) {
            const response = JSON.parse(xhr.responseText);
            if (response.success) {
                allNews = response.data;
                filteredNews = allNews;
                displayNews();
                createPagination();
            }
        }
    };
    
    xhr.send('type=news');
}

function displayNews() {
    const newsList = document.getElementById('newsList');
    newsList.innerHTML = '';
    
    const startIndex = (currentPage - 1) * newsPerPage;
    const endIndex = Math.min(startIndex + newsPerPage, filteredNews.length);
    
    for (let i = startIndex; i < endIndex; i++) {
        const news = filteredNews[i];
        const newsItem = document.createElement('div');
        newsItem.className = 'news-item';
        newsItem.innerHTML = `
            <div class="news-header">${news.title}</div>
            <div class="news-body">
                <div class="news-text">${news.preview}</div>
                <div class="more-info" onclick="openModal(${news.id})">More info</div>
            </div>
        `;
        newsList.appendChild(newsItem);
    }
}

function createPagination() {
    const pagination = document.getElementById('pagination');
    pagination.innerHTML = '';
    
    const totalPages = Math.ceil(filteredNews.length / newsPerPage);
    
    const prevBtn = document.createElement('button');
    prevBtn.textContent = 'Prev';
    prevBtn.onclick = () => changePage(currentPage - 1);
    prevBtn.disabled = currentPage === 1;
    pagination.appendChild(prevBtn);
    
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.textContent = i;
        pageBtn.onclick = () => changePage(i);
        if (i === currentPage) {
            pageBtn.className = 'active';
        }
        pagination.appendChild(pageBtn);
    }
    
    const nextBtn = document.createElement('button');
    nextBtn.textContent = 'Next';
    nextBtn.onclick = () => changePage(currentPage + 1);
    nextBtn.disabled = currentPage === totalPages;
    pagination.appendChild(nextBtn);
}

function changePage(page) {
    const totalPages = Math.ceil(filteredNews.length / newsPerPage);
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        displayNews();
        createPagination();
    }
}

function filterNews() {
    const searchText = document.getElementById('newsSearch').value.toLowerCase();
    filteredNews = allNews.filter(news => 
        news.title.toLowerCase().includes(searchText) || 
        news.preview.toLowerCase().includes(searchText)
    );
    currentPage = 1;
    displayNews();
    createPagination();
}

function openModal(newsId) {
    const news = allNews.find(n => n.id === newsId);
    if (news) {
        document.getElementById('modalTitle').textContent = news.title;
        document.getElementById('modalContent').textContent = news.content;
        document.getElementById('modal').style.display = 'block';
    }
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}
