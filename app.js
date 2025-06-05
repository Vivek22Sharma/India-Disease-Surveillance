// Application data
const outbreakData = {
  "outbreaks": [
    {"id": 1, "date": "2025-06-03", "disease": "Dengue", "category": "Vector-borne", "severity": "High", "color": "#FF4444", "city": "New Delhi", "state": "Delhi", "latitude": 28.644800, "longitude": 77.216721, "cases": 45, "deaths": 2, "status": "Active"},
    {"id": 2, "date": "2025-06-02", "disease": "Malaria", "category": "Vector-borne", "severity": "High", "color": "#FF8800", "city": "Mumbai", "state": "Maharashtra", "latitude": 19.076090, "longitude": 72.877426, "cases": 23, "deaths": 1, "status": "Contained"},
    {"id": 3, "date": "2025-06-01", "disease": "COVID-19", "category": "Respiratory", "severity": "High", "color": "#8800FF", "city": "Bengaluru", "state": "Karnataka", "latitude": 12.972442, "longitude": 77.580643, "cases": 12, "deaths": 0, "status": "Under Investigation"},
    {"id": 4, "date": "2025-05-31", "disease": "Cholera", "category": "Water-borne", "severity": "Medium", "color": "#0088FF", "city": "Chennai", "state": "Tamil Nadu", "latitude": 13.067439, "longitude": 80.237617, "cases": 8, "deaths": 0, "status": "Contained"},
    {"id": 5, "date": "2025-05-30", "disease": "Chikungunya", "category": "Vector-borne", "severity": "Medium", "color": "#FF0088", "city": "Kolkata", "state": "West Bengal", "latitude": 22.572645, "longitude": 88.363892, "cases": 18, "deaths": 0, "status": "Active"},
    {"id": 6, "date": "2025-05-29", "disease": "Japanese Encephalitis", "category": "Vector-borne", "severity": "High", "color": "#880000", "city": "Hyderabad", "state": "Telangana", "latitude": 17.387140, "longitude": 78.491684, "cases": 6, "deaths": 1, "status": "Active"},
    {"id": 7, "date": "2025-05-28", "disease": "Scrub Typhus", "category": "Vector-borne", "severity": "Medium", "color": "#FF8888", "city": "Pune", "state": "Maharashtra", "latitude": 18.516726, "longitude": 73.856255, "cases": 15, "deaths": 0, "status": "Under Investigation"},
    {"id": 8, "date": "2025-05-27", "disease": "Leptospirosis", "category": "Water-borne", "severity": "Medium", "color": "#0044FF", "city": "Ahmedabad", "state": "Gujarat", "latitude": 23.033863, "longitude": 72.585022, "cases": 9, "deaths": 0, "status": "Contained"},
    {"id": 9, "date": "2025-05-26", "disease": "Hepatitis A", "category": "Water-borne", "severity": "Low", "color": "#FFAA00", "city": "Jaipur", "state": "Rajasthan", "latitude": 26.922070, "longitude": 75.778885, "cases": 7, "deaths": 0, "status": "Active"},
    {"id": 10, "date": "2025-05-25", "disease": "Hepatitis E", "category": "Water-borne", "severity": "Low", "color": "#FFCC44", "city": "Lucknow", "state": "Uttar Pradesh", "latitude": 26.850000, "longitude": 80.949997, "cases": 4, "deaths": 0, "status": "Contained"},
    {"id": 11, "date": "2025-05-24", "disease": "Dengue", "category": "Vector-borne", "severity": "High", "color": "#FF4444", "city": "Bhopal", "state": "Madhya Pradesh", "latitude": 23.259933, "longitude": 77.412613, "cases": 32, "deaths": 1, "status": "Active"},
    {"id": 12, "date": "2025-05-23", "disease": "Malaria", "category": "Vector-borne", "severity": "High", "color": "#FF8800", "city": "Patna", "state": "Bihar", "latitude": 25.612677, "longitude": 85.158875, "cases": 28, "deaths": 2, "status": "Active"},
    {"id": 13, "date": "2025-05-22", "disease": "COVID-19", "category": "Respiratory", "severity": "High", "color": "#8800FF", "city": "Bhubaneswar", "state": "Odisha", "latitude": 20.296059, "longitude": 85.824539, "cases": 16, "deaths": 0, "status": "Under Investigation"},
    {"id": 14, "date": "2025-05-21", "disease": "Cholera", "category": "Water-borne", "severity": "Medium", "color": "#0088FF", "city": "Raipur", "state": "Chhattisgarh", "latitude": 21.250000, "longitude": 81.629997, "cases": 11, "deaths": 0, "status": "Contained"},
    {"id": 15, "date": "2025-05-20", "disease": "Chikungunya", "category": "Vector-borne", "severity": "Medium", "color": "#FF0088", "city": "Ranchi", "state": "Jharkhand", "latitude": 23.344315, "longitude": 85.296013, "cases": 21, "deaths": 0, "status": "Active"},
    {"id": 16, "date": "2025-05-19", "disease": "Japanese Encephalitis", "category": "Vector-borne", "severity": "High", "color": "#880000", "city": "Thiruvananthapuram", "state": "Kerala", "latitude": 8.524139, "longitude": 76.936638, "cases": 5, "deaths": 1, "status": "Active"},
    {"id": 17, "date": "2025-05-18", "disease": "Scrub Typhus", "category": "Vector-borne", "severity": "Medium", "color": "#FF8888", "city": "Guwahati", "state": "Assam", "latitude": 26.115103, "longitude": 91.703239, "cases": 13, "deaths": 0, "status": "Under Investigation"},
    {"id": 18, "date": "2025-05-17", "disease": "Leptospirosis", "category": "Water-borne", "severity": "Medium", "color": "#0044FF", "city": "Chandigarh", "state": "Chandigarh", "latitude": 30.741482, "longitude": 76.768066, "cases": 6, "deaths": 0, "status": "Contained"},
    {"id": 19, "date": "2025-05-16", "disease": "Hepatitis A", "category": "Water-borne", "severity": "Low", "color": "#FFAA00", "city": "Srinagar", "state": "Jammu and Kashmir", "latitude": 34.083656, "longitude": 74.797371, "cases": 3, "deaths": 0, "status": "Active"},
    {"id": 20, "date": "2025-05-15", "disease": "Hepatitis E", "category": "Water-borne", "severity": "Low", "color": "#FFCC44", "city": "Dehradun", "state": "Uttarakhand", "latitude": 30.316496, "longitude": 78.032188, "cases": 5, "deaths": 0, "status": "Contained"}
  ],
  "diseases": [
    {"disease": "Dengue", "category": "Vector-borne", "severity": "High", "color": "#FF4444"},
    {"disease": "Malaria", "category": "Vector-borne", "severity": "High", "color": "#FF8800"},
    {"disease": "COVID-19", "category": "Respiratory", "severity": "High", "color": "#8800FF"},
    {"disease": "Cholera", "category": "Water-borne", "severity": "Medium", "color": "#0088FF"},
    {"disease": "Chikungunya", "category": "Vector-borne", "severity": "Medium", "color": "#FF0088"},
    {"disease": "Japanese Encephalitis", "category": "Vector-borne", "severity": "High", "color": "#880000"},
    {"disease": "Scrub Typhus", "category": "Vector-borne", "severity": "Medium", "color": "#FF8888"},
    {"disease": "Leptospirosis", "category": "Water-borne", "severity": "Medium", "color": "#0044FF"},
    {"disease": "Hepatitis A", "category": "Water-borne", "severity": "Low", "color": "#FFAA00"},
    {"disease": "Hepatitis E", "category": "Water-borne", "severity": "Low", "color": "#FFCC44"}
  ],
  "healthTips": {
    "Dengue": {
      "title": "Dengue Prevention",
      "content": "Dengue is a mosquito-borne viral disease. To prevent it, use mosquito repellent containing DEET, wear long-sleeved clothing, and eliminate stagnant water around your home to stop mosquito breeding. If you experience high fever, severe headache, or joint pain, seek medical attention immediately."
    },
    "Malaria": {
      "title": "Malaria Prevention",
      "content": "Malaria is transmitted by Anopheles mosquitoes. Sleep under insecticide-treated mosquito nets, use insect repellent, and take antimalarial medication if prescribed for travel to endemic areas. Symptoms include fever, chills, and sweating; consult a doctor if these appear."
    },
    "COVID-19": {
      "title": "COVID-19 Safety Measures",
      "content": "COVID-19 spreads through respiratory droplets. Wear masks in public, maintain at least 1 meter distance from others, wash hands frequently, and get vaccinated. If you develop fever, cough, or difficulty breathing, isolate and seek medical advice."
    },
    "Cholera": {
      "title": "Cholera Prevention",
      "content": "Cholera is caused by contaminated water or food. Drink only boiled or bottled water, wash hands with soap before eating, and avoid raw or undercooked foods. Vaccination may be recommended in outbreak areas. Severe diarrhea and dehydration are key symptoms; rehydrate and seek help."
    },
    "Chikungunya": {
      "title": "Chikungunya Prevention",
      "content": "Chikungunya is a viral disease spread by mosquitoes. Protect yourself with mosquito repellent, wear long sleeves, and remove standing water to prevent mosquito breeding. Symptoms include fever and severe joint pain; rest and hydration are key for recovery."
    },
    "Japanese Encephalitis": {
      "title": "Japanese Encephalitis Prevention",
      "content": "Japanese Encephalitis is a mosquito-borne viral disease common in rural areas. Get vaccinated before traveling to endemic regions, use mosquito nets, and avoid outdoor activities at dusk. Symptoms can include fever, headache, and confusion; seek immediate medical care."
    },
    "Scrub Typhus": {
      "title": "Scrub Typhus Prevention",
      "content": "Scrub Typhus is caused by bacteria from mite bites. Avoid walking barefoot in grassy or wooded areas, wear protective clothing, and apply insect repellent. Symptoms include fever, rash, and a bite mark; antibiotics are effective if treated early."
    },
    "Leptospirosis": {
      "title": "Leptospirosis Prevention",
      "content": "Leptospirosis is a bacterial infection spread through contact with water contaminated by infected animals. Avoid wading in floodwaters, wear protective footwear, and maintain hygiene. Symptoms include fever, muscle pain, and jaundice; seek treatment promptly."
    },
    "Hepatitis A": {
      "title": "Hepatitis A Prevention",
      "content": "Hepatitis A is a viral liver disease spread through contaminated food or water. Get vaccinated, drink safe water, and practice good sanitation by washing hands before eating. Symptoms include fatigue, nausea, and jaundice; rest and medical monitoring are advised."
    },
    "Hepatitis E": {
      "title": "Hepatitis E Prevention",
      "content": "Hepatitis E is a waterborne viral disease affecting the liver. Drink boiled or bottled water, avoid eating contaminated food, and maintain hygiene. Symptoms are similar to Hepatitis A, including jaundice and fatigue; most cases resolve with supportive care."
    }
  }
};

let map;
let markerClusterGroup;
let currentMarkers = [];
let filteredOutbreaks = [...outbreakData.outbreaks];
let diseaseChart;
let stateChart;
let chartsInitialized = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeMap();
    setupEventListeners();
    renderDiseaseFilters();
    renderLegend();
    updateMarkers();
    updateStatistics();
    setDefaultDates();
    updateHealthTips();
});

// Initialize the map
function initializeMap() {
    map = L.map('map').setView([20.5937, 78.9629], 5);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18
    }).addTo(map);
    
    markerClusterGroup = L.markerClusterGroup({
        chunkedLoading: true,
        maxClusterRadius: 50
    });
    
    map.addLayer(markerClusterGroup);
}

// Setup event listeners
function setupEventListeners() {
    // Tab navigation
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', () => switchTab(tab.dataset.tab));
    });
    
    // Disease search
    document.getElementById('diseaseSearch').addEventListener('input', handleDiseaseSearch);
    
    // Select all checkbox
    document.getElementById('selectAll').addEventListener('click', handleSelectAll);
    
    // Filter buttons
    document.getElementById('applyFilters').addEventListener('click', applyFilters);
    document.getElementById('resetFilters').addEventListener('click', resetFilters);
    
    // Time filter
    document.querySelectorAll('input[name="timeFilter"]').forEach(radio => {
        radio.addEventListener('change', handleTimeFilterChange);
    });
    
    // Map controls
    document.getElementById('resetView').addEventListener('click', resetMapView);
    document.getElementById('toggleSidebar').addEventListener('click', toggleSidebar);
    
    // Language selector
    document.getElementById('languageSelect').addEventListener('change', handleLanguageChange);
    
    // Custom date inputs
    document.getElementById('startDate').addEventListener('change', applyFilters);
    document.getElementById('endDate').addEventListener('change', applyFilters);
    
    // Chat pop-up controls
    document.getElementById('toggleChatPopup').addEventListener('click', toggleChatPopup);
    document.getElementById('closeChatPopup').addEventListener('click', toggleChatPopup);
    document.getElementById('sendChat').addEventListener('click', handleChatSubmit);
    document.getElementById('chatInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleChatSubmit();
    });
}

// Toggle chat pop-up
function toggleChatPopup() {
    const chatPopup = document.getElementById('chatPopup');
    chatPopup.classList.toggle('hidden');
}

// Switch between tabs
function switchTab(tabName) {
    document.querySelectorAll('.nav-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    
    document.querySelectorAll('.view-container').forEach(view => view.classList.add('hidden'));
    document.getElementById(`${tabName}View`).classList.remove('hidden');
    
    if (tabName === 'statistics') {
        setTimeout(() => {
            if (!chartsInitialized) {
                initializeCharts();
                chartsInitialized = true;
            } else {
                updateCharts();
            }
        }, 200);
    }
    
    if (tabName === 'map') {
        setTimeout(() => map.invalidateSize(), 100);
    }
    
    if (tabName === 'about') {
        updateHealthTips();
    }
}

// Render disease filters
function renderDiseaseFilters() {
    const container = document.getElementById('diseaseFilters');
    container.innerHTML = '';
    
    outbreakData.diseases.forEach(disease => {
        const filterItem = document.createElement('label');
        filterItem.className = 'checkbox-container';
        filterItem.innerHTML = `
            <input type="checkbox" value="${disease.disease}" checked>
            <span class="checkmark"></span>
            <div class="disease-marker" style="background-color: ${disease.color}"></div>
            ${disease.disease}
        `;
        filterItem.querySelector('input').addEventListener('change', () => {
            applyFilters();
            updateHealthTips();
        });
        container.appendChild(filterItem);
    });
}

// Render legend
function renderLegend() {
    const container = document.getElementById('legendItems');
    container.innerHTML = '';
    
    outbreakData.diseases.forEach(disease => {
        const legendItem = document.createElement('div');
        legendItem.className = 'legend-item';
        legendItem.innerHTML = `
            <div class="legend-marker" style="background-color: ${disease.color}"></div>
            ${disease.disease}
        `;
        container.appendChild(legendItem);
    });
}

// Handle disease search
function handleDiseaseSearch(event) {
    const searchTerm = event.target.value.toLowerCase();
    document.querySelectorAll('#diseaseFilters .checkbox-container').forEach(checkbox => {
        const diseaseName = checkbox.textContent.trim().toLowerCase();
        checkbox.style.display = diseaseName.includes(searchTerm) ? 'flex' : 'none';
    });
}

// Handle select all checkbox
function handleSelectAll(event) {
    document.querySelectorAll('#diseaseFilters input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = event.target.checked;
    });
    applyFilters();
    updateHealthTips();
}

// Handle time filter change
function handleTimeFilterChange(event) {
    const customDateRange = document.getElementById('customDateRange');
    customDateRange.style.display = event.target.value === 'custom' ? 'flex' : 'none';
    if (event.target.value !== 'custom') applyFilters();
}

// Apply filters
function applyFilters() {
    const selectedDiseases = getSelectedDiseases();
    const timeFilter = getTimeFilter();
    
    filteredOutbreaks = outbreakData.outbreaks.filter(outbreak => {
        const diseaseMatch = selectedDiseases.includes(outbreak.disease);
        const timeMatch = isWithinTimeRange(outbreak.date, timeFilter);
        return diseaseMatch && timeMatch;
    });
    
    updateMarkers();
    updateStatistics();
    if (chartsInitialized) updateCharts();
    updateHealthTips();
}

// Get selected diseases
function getSelectedDiseases() {
    return Array.from(document.querySelectorAll('#diseaseFilters input[type="checkbox"]:checked')).map(cb => cb.value);
}

// Get time filter
function getTimeFilter() {
    const selectedRadio = document.querySelector('input[name="timeFilter"]:checked');
    const filterValue = selectedRadio.value;
    
    if (filterValue === 'custom') {
        return {
            type: 'custom',
            start: document.getElementById('startDate').value,
            end: document.getElementById('endDate').value
        };
    }
    
    return {
        type: 'days',
        days: parseInt(filterValue)
    };
}

// Check if date is within time range
function isWithinTimeRange(dateString, timeFilter) {
    const date = new Date(dateString);
    const now = new Date();
    
    if (timeFilter.type === 'days') {
        const daysAgo = new Date(now);
        daysAgo.setDate(now.getDate() - timeFilter.days);
        return date >= daysAgo;
    } else if (timeFilter.type === 'custom') {
        if (!timeFilter.start || !timeFilter.end) return true;
        const startDate = new Date(timeFilter.start);
        const endDate = new Date(timeFilter.end);
        return date >= startDate && date <= endDate;
    }
    
    return true;
}

// Reset filters
function resetFilters() {
    document.querySelectorAll('#diseaseFilters input[type="checkbox"]').forEach(cb => cb.checked = true);
    document.getElementById('selectAll').checked = true;
    
    document.querySelector('input[name="timeFilter"][value="7"]').checked = true;
    document.getElementById('customDateRange').style.display = 'none';
    
    document.getElementById('diseaseSearch').value = '';
    document.querySelectorAll('#diseaseFilters .checkbox-container').forEach(item => {
        item.style.display = 'flex';
    });
    
    applyFilters();
    updateHealthTips();
}

// Update map markers
function updateMarkers() {
    markerClusterGroup.clearLayers();
    currentMarkers = [];
    
    filteredOutbreaks.forEach(outbreak => {
        const marker = L.circleMarker([outbreak.latitude, outbreak.longitude], {
            color: outbreak.color,
            fillColor: outbreak.color,
            fillOpacity: 0.7,
            radius: Math.max(6, Math.sqrt(outbreak.cases) * 2),
            weight: 2
        });
        
        const popupContent = `
            <div class="popup-content">
                <h4>${outbreak.disease}</h4>
                <p><strong>Location:</strong> ${outbreak.city}, ${outbreak.state}</p>
                <p><strong>Cases:</strong> ${outbreak.cases}</p>
                <p><strong>Deaths:</strong> ${outbreak.deaths}</p>
                <p><strong>Date:</strong> ${formatDate(outbreak.date)}</p>
                <span class="status status--${getStatusClass(outbreak.status)}">${outbreak.status}</span>
            </div>
        `;
        
        marker.bindPopup(popupContent);
        markerClusterGroup.addLayer(marker);
        currentMarkers.push(marker);
    });
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Get status class for styling
function getStatusClass(status) {
    switch (status.toLowerCase()) {
        case 'active':
            return 'error';
        case 'contained':
            return 'success';
        case 'under investigation':
            return 'warning';
        default:
            return 'info';
    }
}

// Update statistics
function updateStatistics() {
    const totalCases = filteredOutbreaks.reduce((sum, outbreak) => sum + outbreak.cases, 0);
    const totalDeaths = filteredOutbreaks.reduce((sum, outbreak) => sum + outbreak.deaths, 0);
    const activeOutbreaks = filteredOutbreaks.filter(o => o.status.toLowerCase() === 'active').length;
    const statesAffected = [...new Set(filteredOutbreaks.map(o => o.state))].length;
    
    document.getElementById('totalCases').textContent = totalCases;
    document.getElementById('totalDeaths').textContent = totalDeaths;
    document.getElementById('activeOutbreaks').textContent = activeOutbreaks;
    document.getElementById('statesAffected').textContent = statesAffected;
}

// Initialize charts
function initializeCharts() {
    const diseaseCtx = document.getElementById('diseaseChart').getContext('2d');
    const stateCtx = document.getElementById('stateChart').getContext('2d');
    
    const diseaseData = {};
    filteredOutbreaks.forEach(outbreak => {
        diseaseData[outbreak.disease] = (diseaseData[outbreak.disease] || 0) + outbreak.cases;
    });
    
    const stateData = {};
    filteredOutbreaks.forEach(outbreak => {
        stateData[outbreak.state] = (stateData[outbreak.state] || 0) + outbreak.cases;
    });
    
    const diseaseColors = outbreakData.diseases.reduce((acc, disease) => {
        acc[disease.disease] = disease.color;
        return acc;
    }, {});
    
    diseaseChart = new Chart(diseaseCtx, {
        type: 'pie',
        data: {
            labels: Object.keys(diseaseData),
            datasets: [{
                data: Object.values(diseaseData),
                backgroundColor: Object.keys(diseaseData).map(disease => diseaseColors[disease])
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
    
    stateChart = new Chart(stateCtx, {
        type: 'bar',
        data: {
            labels: Object.keys(stateData),
            datasets: [{
                label: 'Cases',
                data: Object.values(stateData),
                backgroundColor: '#21808d'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Update charts
function updateCharts() {
    const diseaseData = {};
    filteredOutbreaks.forEach(outbreak => {
        diseaseData[outbreak.disease] = (diseaseData[outbreak.disease] || 0) + outbreak.cases;
    });
    
    const stateData = {};
    filteredOutbreaks.forEach(outbreak => {
        stateData[outbreak.state] = (stateData[outbreak.state] || 0) + outbreak.cases;
    });
    
    const diseaseColors = outbreakData.diseases.reduce((acc, disease) => {
        acc[disease.disease] = disease.color;
        return acc;
    }, {});
    
    diseaseChart.data.labels = Object.keys(diseaseData);
    diseaseChart.data.datasets[0].data = Object.values(diseaseData);
    diseaseChart.data.datasets[0].backgroundColor = Object.keys(diseaseData).map(disease => diseaseColors[disease]);
    diseaseChart.update();
    
    stateChart.data.labels = Object.keys(stateData);
    stateChart.data.datasets[0].data = Object.values(stateData);
    stateChart.update();
}

// Set default dates for custom range
function setDefaultDates() {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 7);
    
    document.getElementById('startDate').value = startDate.toISOString().split('T')[0];
    document.getElementById('endDate').value = endDate.toISOString().split('T')[0];
}

// Reset map view
function resetMapView() {
    map.setView([20.5937, 78.9629], 5);
}

// Toggle sidebar
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('collapsed');
    setTimeout(() => map.invalidateSize(), 300);
}

// Handle language change
function handleLanguageChange(event) {
    const lang = event.target.value;
    if (lang === 'hi') {
        alert('Hindi language support is coming soon!');
        document.getElementById('languageSelect').value = 'en';
    }
}

// Get health tip for a specific disease from static data
function getHealthTipForDisease(disease) {
    const tip = outbreakData.healthTips[disease];
    if (tip) {
        return `${disease}: ${tip.title} - ${tip.content}`;
    }
    return null; // No tip available (shouldn't happen since all diseases are covered)
}

// Update health tips using static data
function updateHealthTips() {
    const selectedDiseases = getSelectedDiseases();
    const healthTipsContent = document.getElementById('healthTipsContent');
    
    if (selectedDiseases.length === 0) {
        healthTipsContent.innerHTML = 'Select diseases in the map view to see specific health tips and preventive measures.';
        return;
    }
    
    healthTipsContent.innerHTML = 'Loading health tips...';
    
    const tips = selectedDiseases
        .map(disease => {
            const tip = getHealthTipForDisease(disease);
            return tip ? `<li>${tip}</li>` : null;
        })
        .filter(tip => tip);
    
    if (tips.length > 0) {
        healthTipsContent.innerHTML = `<ul>${tips.join('')}</ul>`;
    } else {
        healthTipsContent.innerHTML = 'No health tips available for the selected diseases.';
    }
}

// Handle chat submission with direct responses
function handleChatSubmit() {
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    const userMessage = chatInput.value.trim();
    
    if (!userMessage) return;
    
    // Add user message
    const userMsgDiv = document.createElement('div');
    userMsgDiv.className = 'chat-message chat-message--user';
    userMsgDiv.innerHTML = `<p>${userMessage}</p>`;
    chatMessages.appendChild(userMsgDiv);
    
    chatInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Add bot response
    const botMsgDiv = document.createElement('div');
    botMsgDiv.className = 'chat-message chat-message--bot';
    botMsgDiv.innerHTML = `<p>Thinking...</p>`;
    chatMessages.appendChild(botMsgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Process user message
    const lowerMessage = userMessage.toLowerCase();
    let response = null;
    
    // Check if the message mentions any disease
    const allDiseases = outbreakData.diseases.map(d => d.disease.toLowerCase());
    const mentionedDiseases = allDiseases.filter(disease => lowerMessage.includes(disease));
    
    if (mentionedDiseases.length > 0) {
        // Fetch tips for all mentioned diseases
        const tips = mentionedDiseases.map(disease => {
            const originalDisease = outbreakData.diseases.find(d => d.disease.toLowerCase() === disease).disease;
            return getHealthTipForDisease(originalDisease);
        });
        
        response = tips.filter(tip => tip).join('<br>');
    }
    
    if (!response) {
        // Default response for non-disease queries or if no diseases are mentioned
        response = 'I can provide general health tips for specific diseases like Dengue, Malaria, or COVID-19. For other queries or symptoms (e.g., fever, cough), I recommend consulting a healthcare professional for personalized advice.';
    }
    
    setTimeout(() => {
        botMsgDiv.innerHTML = `<p>${response}</p>`;
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 500);
}