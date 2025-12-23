let allData = [];
let displayedCount = 0;
const itemsPerPage = 10;

document.getElementById('searchBtn').addEventListener('click', searchData);
document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchData();
    }
});
document.getElementById('loadMoreBtn').addEventListener('click', loadMore);

function searchData() {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', 'ajax.php', true);
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    
    xhr.onload = function() {
        if (xhr.status === 200) {
            const response = JSON.parse(xhr.responseText);
            if (response.success) {
                allData = response.data;
                displayedCount = 0;
                document.getElementById('resultsList').innerHTML = '';
                loadMore();
            }
        }
    };
    
    xhr.send('type=nickname');
}

function loadMore() {
    const resultsList = document.getElementById('resultsList');
    const endIndex = Math.min(displayedCount + itemsPerPage, allData.length);
    
    for (let i = displayedCount; i < endIndex; i++) {
        const item = document.createElement('div');
        item.className = 'result-item';
        item.textContent = allData[i];
        resultsList.appendChild(item);
    }
    
    displayedCount = endIndex;
    
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (displayedCount < allData.length) {
        loadMoreBtn.style.display = 'block';
    } else {
        loadMoreBtn.style.display = 'none';
    }
}
