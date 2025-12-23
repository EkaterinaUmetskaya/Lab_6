let scheduleData = [];
let filteredSchedule = [];

document.addEventListener('DOMContentLoaded', function() {
    loadSchedule();
    setupFilters();
    loadFromCookies();
    updateDateInfo();
});

function loadSchedule() {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'schedule.json', true);
    
    xhr.onload = function() {
        if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            scheduleData = data.schedule;
            filterSchedule();
        }
    };
    
    xhr.send();
}

function setupFilters() {
    document.getElementById('searchSubject').addEventListener('input', () => {
        filterSchedule();
        saveFilters();
    });
    document.getElementById('filterCourse').addEventListener('change', () => {
        filterSchedule();
        saveFilters();
    });
    document.getElementById('filterGroup').addEventListener('change', () => {
        filterSchedule();
        saveFilters();
    });
    document.getElementById('filterDay').addEventListener('change', () => {
        filterSchedule();
        saveFilters();
    });
    document.querySelector('.search-btn').addEventListener('click', () => {
        filterSchedule();
    });
}

function filterSchedule() {
    const searchText = document.getElementById('searchSubject').value.toLowerCase();
    const course = document.getElementById('filterCourse').value;
    const group = document.getElementById('filterGroup').value;
    const day = document.getElementById('filterDay').value;
    
    filteredSchedule = scheduleData.filter(item => {
        const matchSearch = !searchText || item.subject.toLowerCase().includes(searchText);
        const matchCourse = !course || item.course.toString() === course;
        const matchGroup = !group || item.group === group;
        const matchDay = !day || item.day === day;
        return matchSearch && matchCourse && matchGroup && matchDay;
    });
    
    displaySchedule();
}

function displaySchedule() {
    const scheduleList = document.getElementById('scheduleList');
    scheduleList.innerHTML = '';
    
    if (filteredSchedule.length === 0) {
        scheduleList.innerHTML = '<div style="text-align: center; padding: 20px; color: white;">Нет данных по выбранным фильтрам</div>';
        return;
    }
    
    filteredSchedule.forEach(item => {
        const scheduleItem = document.createElement('div');
        scheduleItem.className = 'schedule-item';
        scheduleItem.innerHTML = `
            <div class="item-main" onclick="toggleDetails(${item.id})">
                <div class="item-left">
                    <div class="item-day">${item.day}</div>
                    <div class="item-date">${item.date}</div>
                </div>
                <div class="item-center">
                    <div class="item-pair">${item.pair} пара</div>
                    <div class="item-time">(${item.time})</div>
                </div>
                <div class="item-right">
                    <div class="item-subject">${item.subject}</div>
                    <div class="item-type">${item.type}</div>
                    <div class="item-professor">${item.professor}</div>
                </div>
                <div class="item-week">${item.auditorium} ауд</div>
            </div>
            <div class="item-details" id="details-${item.id}">
                <div class="detail-row"><strong>Предмет:</strong> ${item.subject}</div>
                <div class="detail-row"><strong>Тип:</strong> ${item.type}</div>
                <div class="detail-row"><strong>Преподаватель:</strong> ${item.professor}</div>
                <div class="detail-row"><strong>Аудитория:</strong> ${item.auditorium}</div>
                <div class="detail-row"><strong>Время:</strong> ${item.time}</div>
                <div class="detail-row"><strong>Курс:</strong> ${item.course}</div>
                <div class="detail-row"><strong>Группа:</strong> ${item.group}</div>
                <div class="detail-row"><strong>День:</strong> ${item.day}</div>
            </div>
        `;
        scheduleList.appendChild(scheduleItem);
    });
}

function toggleDetails(itemId) {
    const allDetails = document.querySelectorAll('.item-details');
    allDetails.forEach(detail => {
        if (detail.id !== `details-${itemId}`) {
            detail.classList.remove('active');
        }
    });
    
    const details = document.getElementById(`details-${itemId}`);
    details.classList.toggle('active');
}

function saveFilters() {
    const filters = {
        search: document.getElementById('searchSubject').value,
        course: document.getElementById('filterCourse').value,
        group: document.getElementById('filterGroup').value,
        day: document.getElementById('filterDay').value
    };
    document.cookie = `scheduleFilters=${JSON.stringify(filters)}; path=/; max-age=31536000`;
}

function loadFromCookies() {
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
        const [name, value] = cookie.trim().split('=');
        if (name === 'scheduleFilters') {
            try {
                const filters = JSON.parse(decodeURIComponent(value));
                document.getElementById('searchSubject').value = filters.search || '';
                
                const courseSelect = document.getElementById('filterCourse');
                const groupSelect = document.getElementById('filterGroup');
                const daySelect = document.getElementById('filterDay');
                
                if (filters.course) {
                    courseSelect.value = filters.course;
                    courseSelect.classList.add('highlighted');
                }
                
                if (filters.group) {
                    groupSelect.value = filters.group;
                    groupSelect.classList.add('highlighted');
                }
                
                if (filters.day) {
                    daySelect.value = filters.day;
                    daySelect.classList.add('highlighted');
                }
                
                setTimeout(() => {
                    document.querySelectorAll('.highlighted').forEach(el => {
                        el.classList.remove('highlighted');
                    });
                }, 3000);
                
                filterSchedule();
            } catch (e) {
                console.error('Error loading filters from cookies');
            }
            break;
        }
    }
}

function updateDateInfo() {
    const dateInfo = document.getElementById('dateInfo');
    const weekNumber = getWeekNumber(new Date());
    dateInfo.title = `Неделя ${weekNumber}`;
}

function getWeekNumber(date) {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date - firstDayOfYear) / 86400000;
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
}
