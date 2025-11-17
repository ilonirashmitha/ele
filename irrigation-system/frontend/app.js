const API_BASE_URL = 'http://localhost:5000/api';

let chart7Days = null;
let chart4Weeks = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadDashboardData();
    loadIrrigationLogs();
    setupCharts();
    
    // Set today's date as default
    document.getElementById('date').valueAsDate = new Date();
    
    // Form submission
    document.getElementById('irrigationForm').addEventListener('submit', handleFormSubmit);
});

// Load dashboard summary
async function loadDashboardData() {
    try {
        const response = await fetch(`${API_BASE_URL}/irrigation-logs/summary`);
        const data = await response.json();
        
        document.getElementById('totalWater').textContent = `${data.totalVolume.toLocaleString()} L`;
        document.getElementById('totalIrrigations').textContent = data.totalIrrigations;
        document.getElementById('avgDuration').textContent = `${data.avgDuration} min`;
    } catch (error) {
        console.error('Error loading dashboard data:', error);
    }
}

// Load irrigation logs
async function loadIrrigationLogs() {
    try {
        const response = await fetch(`${API_BASE_URL}/irrigation-logs`);
        const logs = await response.json();
        
        const tbody = document.getElementById('logsTableBody');
        
        if (logs.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="no-data">No irrigation logs found. Add your first entry above.</td></tr>';
            return;
        }
        
        tbody.innerHTML = logs.map(log => `
            <tr>
                <td>${new Date(log.date).toLocaleDateString()}</td>
                <td>${log.cropType}</td>
                <td>${log.waterSource}</td>
                <td>${log.waterVolume.toLocaleString()}</td>
                <td>${log.duration}</td>
                <td>${log.remarks || '-'}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="editLog('${log._id}')">Edit</button>
                    <button class="action-btn delete-btn" onclick="deleteLog('${log._id}')">Delete</button>
                </td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Error loading logs:', error);
    }
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = {
        fieldId: '507f1f77bcf86cd799439011', // Mock field ID
        cropType: document.getElementById('cropType').value,
        waterSource: document.getElementById('waterSource').value,
        date: document.getElementById('date').value,
        duration: parseInt(document.getElementById('duration').value),
        waterVolume: parseInt(document.getElementById('waterVolume').value),
        remarks: document.getElementById('remarks').value
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/irrigation-logs`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        if (response.ok) {
            alert('Irrigation log added successfully!');
            document.getElementById('irrigationForm').reset();
            document.getElementById('date').valueAsDate = new Date();
            loadDashboardData();
            loadIrrigationLogs();
            updateCharts();
        } else {
            alert('Error adding irrigation log');
        }
    } catch (error) {
        console.error('Error submitting form:', error);
        alert('Error connecting to server');
    }
}

// Delete log
async function deleteLog(id) {
    if (!confirm('Are you sure you want to delete this log?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/irrigation-logs/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            alert('Log deleted successfully!');
            loadDashboardData();
            loadIrrigationLogs();
            updateCharts();
        } else {
            alert('Error deleting log');
        }
    } catch (error) {
        console.error('Error deleting log:', error);
    }
}

// Edit log (simplified - just shows alert)
function editLog(id) {
    alert('Edit functionality: In a full implementation, this would open a modal to edit the log entry.');
}

// Get recommendations
async function getRecommendations() {
    const cropType = document.getElementById('recCropType').value;
    const condition = document.getElementById('condition').value;
    const rainfall = document.getElementById('rainfall').value;
    
    if (!cropType || !condition) {
        alert('Please select both crop type and soil condition');
        return;
    }
    
    try {
        const url = `${API_BASE_URL}/recommendations?cropType=${cropType}&condition=${condition}&rainfall=${rainfall}`;
        const response = await fetch(url);
        const data = await response.json();
        
        if (response.ok) {
            const resultDiv = document.getElementById('recommendationResult');
            const contentDiv = document.getElementById('recommendationContent');
            
            contentDiv.innerHTML = `
                <p><strong>Crop:</strong> ${data.cropType}</p>
                <p><strong>Soil Condition:</strong> ${data.condition}</p>
                <p><strong>Recommended Frequency:</strong> ${data.frequencyPerWeek} times per week</p>
                <p><strong>Recommended Volume:</strong> ${data.volumePerHa.toLocaleString()} L per hectare</p>
                <p><strong>Next Irrigation:</strong> ${data.nextIrrigationIn}</p>
                <p><strong>Estimated Volume:</strong> ${data.estimatedVolume}</p>
                ${data.weatherAdvice ? `<p style="color: #ef4444;"><strong>Weather Advisory:</strong> ${data.weatherAdvice}</p>` : ''}
            `;
            
            resultDiv.style.display = 'block';
        } else {
            alert(data.message || 'Error getting recommendations');
        }
    } catch (error) {
        console.error('Error getting recommendations:', error);
        alert('Error connecting to server');
    }
}

// Setup charts
function setupCharts() {
    const ctx7Days = document.getElementById('chart7Days').getContext('2d');
    const ctx4Weeks = document.getElementById('chart4Weeks').getContext('2d');
    
    chart7Days = new Chart(ctx7Days, {
        type: 'bar',
        data: {
            labels: [],
            datasets: [{
                label: 'Water Volume (L)',
                data: [],
                backgroundColor: '#667eea',
                borderColor: '#764ba2',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Water Volume (Liters)'
                    }
                }
            }
        }
    });
    
    chart4Weeks = new Chart(ctx4Weeks, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Water Volume (L)',
                data: [],
                backgroundColor: 'rgba(102, 126, 234, 0.2)',
                borderColor: '#667eea',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Water Volume (Liters)'
                    }
                }
            }
        }
    });
    
    updateCharts();
}

// Update charts with data
async function updateCharts() {
    try {
        // Last 7 days
        const response7Days = await fetch(`${API_BASE_URL}/irrigation-logs/last7days`);
        const data7Days = await response7Days.json();
        
        const dailyData = {};
        data7Days.forEach(log => {
            const date = new Date(log.date).toLocaleDateString();
            dailyData[date] = (dailyData[date] || 0) + log.waterVolume;
        });
        
        chart7Days.data.labels = Object.keys(dailyData);
        chart7Days.data.datasets[0].data = Object.values(dailyData);
        chart7Days.update();
        
        // Last 4 weeks
        const response4Weeks = await fetch(`${API_BASE_URL}/irrigation-logs/last4weeks`);
        const data4Weeks = await response4Weeks.json();
        
        const weeklyData = {};
        data4Weeks.forEach(log => {
            const date = new Date(log.date);
            const weekStart = new Date(date.setDate(date.getDate() - date.getDay()));
            const weekLabel = weekStart.toLocaleDateString();
            weeklyData[weekLabel] = (weeklyData[weekLabel] || 0) + log.waterVolume;
        });
        
        chart4Weeks.data.labels = Object.keys(weeklyData);
        chart4Weeks.data.datasets[0].data = Object.values(weeklyData);
        chart4Weeks.update();
    } catch (error) {
        console.error('Error updating charts:', error);
    }
}
