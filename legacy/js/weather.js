// Weather Widget JavaScript for KCA Safety AI System

class WeatherWidget {
    constructor(containerId, options = {}) {
        this.container = document.getElementById(containerId);
        this.location = options.location || '서울특별시';
        this.apiKey = options.apiKey || 'YOUR_API_KEY_HERE';
        this.apiBaseUrl = 'https://api.openweathermap.org/data/2.5';
        this.updateInterval = options.updateInterval || 10 * 60 * 1000; // 10 minutes
        this.onWeatherUpdate = options.onWeatherUpdate || null;
        
        this.init();
    }
    
    init() {
        if (!this.container) {
            console.error('Weather widget container not found');
            return;
        }
        
        this.render();
        this.fetchWeather(this.location);
        
        // Set up auto-update
        setInterval(() => {
            this.fetchWeather(this.location);
        }, this.updateInterval);
    }
    
    render() {
        this.container.innerHTML = `
            <div class="weather-widget-content">
                <div class="weather-header">
                    <div class="weather-location">
                        <i data-lucide="map-pin"></i>
                        <span>${this.location}</span>
                    </div>
                    <div class="weather-update-time" id="weatherUpdateTime">
                        마지막 업데이트: 없음
                    </div>
                </div>
                
                <div class="weather-loading" id="weatherLoading">
                    <div class="loading-spinner"></div>
                    <p>기상 정보를 불러오는 중...</p>
                </div>
                
                <div class="weather-content" id="weatherContent" style="display: none;">
                    <div class="weather-main">
                        <div class="weather-icon" id="weatherIcon">
                            <i data-lucide="sun"></i>
                        </div>
                        <div class="weather-temp">
                            <span class="current-temp" id="currentTemp">--</span>
                            <span class="temp-unit">°C</span>
                        </div>
                        <div class="weather-desc" id="weatherDesc">--</div>
                    </div>
                    
                    <div class="weather-details">
                        <div class="weather-detail-item">
                            <i data-lucide="thermometer"></i>
                            <span>체감온도</span>
                            <span id="feelsLike">--°C</span>
                        </div>
                        <div class="weather-detail-item">
                            <i data-lucide="droplets"></i>
                            <span>습도</span>
                            <span id="humidity">--%</span>
                        </div>
                        <div class="weather-detail-item">
                            <i data-lucide="wind"></i>
                            <span>풍속</span>
                            <span id="windSpeed">-- m/s</span>
                        </div>
                        <div class="weather-detail-item">
                            <i data-lucide="eye"></i>
                            <span>가시거리</span>
                            <span id="visibility">-- km</span>
                        </div>
                    </div>
                    
                    <div class="weather-safety-indicator" id="weatherSafety">
                        <div class="safety-level safety-good">
                            <i data-lucide="check-circle"></i>
                            <span>검사 작업에 적합한 날씨입니다</span>
                        </div>
                    </div>
                </div>
                
                <div class="weather-error" id="weatherError" style="display: none;">
                    <i data-lucide="alert-circle"></i>
                    <p>기상 정보를 불러올 수 없습니다</p>
                    <button class="retry-btn" onclick="window.weatherWidget?.fetchWeather('${this.location}')">
                        다시 시도
                    </button>
                </div>
            </div>
        `;
        
        // Initialize Lucide icons
        lucide.createIcons();
    }
    
    async fetchWeather(locationName) {
        try {
            this.showLoading();
            
            // Mock weather data for demo (replace with actual API call)
            const mockWeatherData = this.getMockWeatherData();
            
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            this.displayWeather(mockWeatherData);
            this.hideLoading();
            
            // Call callback if provided
            if (this.onWeatherUpdate) {
                this.onWeatherUpdate(mockWeatherData);
            }
            
        } catch (error) {
            console.error('Weather fetch error:', error);
            this.showError('기상 정보를 불러오는 중 오류가 발생했습니다.');
        }
    }
    
    getMockWeatherData() {
        // Mock data for demonstration
        const mockData = {
            location: this.location,
            temperature: Math.round(Math.random() * 20 + 5), // 5-25°C
            feelsLike: Math.round(Math.random() * 20 + 5),
            humidity: Math.round(Math.random() * 40 + 40), // 40-80%
            windSpeed: Math.round(Math.random() * 10 + 2), // 2-12 m/s
            visibility: Math.round(Math.random() * 5 + 5), // 5-10 km
            description: '맑음',
            icon: 'sun',
            pressure: Math.round(Math.random() * 50 + 1000), // 1000-1050 hPa
            sunrise: '06:30',
            sunset: '18:45'
        };
        
        // Determine weather condition based on random factors
        const conditions = [
            { desc: '맑음', icon: 'sun', safety: 'good' },
            { desc: '구름 조금', icon: 'cloud', safety: 'good' },
            { desc: '흐림', icon: 'cloud', safety: 'caution' },
            { desc: '비', icon: 'cloud-rain', safety: 'warning' },
            { desc: '강풍', icon: 'wind', safety: 'danger' }
        ];
        
        const condition = conditions[Math.floor(Math.random() * conditions.length)];
        mockData.description = condition.desc;
        mockData.icon = condition.icon;
        mockData.safetyLevel = condition.safety;
        
        return mockData;
    }
    
    displayWeather(data) {
        // Update temperature
        document.getElementById('currentTemp').textContent = data.temperature;
        document.getElementById('feelsLike').textContent = `${data.feelsLike}°C`;
        
        // Update details
        document.getElementById('humidity').textContent = `${data.humidity}%`;
        document.getElementById('windSpeed').textContent = `${data.windSpeed} m/s`;
        document.getElementById('visibility').textContent = `${data.visibility} km`;
        
        // Update description
        document.getElementById('weatherDesc').textContent = data.description;
        
        // Update icon
        const iconElement = document.getElementById('weatherIcon');
        iconElement.innerHTML = `<i data-lucide="${data.icon}"></i>`;
        
        // Update safety indicator
        this.updateSafetyIndicator(data);
        
        // Update timestamp
        const now = new Date();
        document.getElementById('weatherUpdateTime').textContent = 
            `마지막 업데이트: ${KCAApp.formatTime(now)}`;
        
        // Show content
        document.getElementById('weatherContent').style.display = 'block';
        
        // Initialize icons
        lucide.createIcons();
    }
    
    updateSafetyIndicator(data) {
        const safetyElement = document.getElementById('weatherSafety');
        const safetyLevel = this.calculateSafetyLevel(data);
        
        let safetyClass, safetyIcon, safetyText;
        
        switch (safetyLevel) {
            case 'good':
                safetyClass = 'safety-good';
                safetyIcon = 'check-circle';
                safetyText = '검사 작업에 적합한 날씨입니다';
                break;
            case 'caution':
                safetyClass = 'safety-caution';
                safetyIcon = 'alert-triangle';
                safetyText = '주의가 필요한 날씨입니다';
                break;
            case 'warning':
                safetyClass = 'safety-warning';
                safetyIcon = 'alert-triangle';
                safetyText = '야외 작업 시 주의하세요';
                break;
            case 'danger':
                safetyClass = 'safety-danger';
                safetyIcon = 'x-circle';
                safetyText = '야외 작업을 피해주세요';
                break;
            default:
                safetyClass = 'safety-good';
                safetyIcon = 'check-circle';
                safetyText = '날씨 정보를 확인해주세요';
        }
        
        safetyElement.innerHTML = `
            <div class="safety-level ${safetyClass}">
                <i data-lucide="${safetyIcon}"></i>
                <span>${safetyText}</span>
            </div>
        `;
    }
    
    calculateSafetyLevel(data) {
        // Simple safety calculation based on weather conditions
        if (data.safetyLevel) {
            return data.safetyLevel;
        }
        
        let score = 100;
        
        // Temperature factor
        if (data.temperature < 0 || data.temperature > 35) score -= 30;
        else if (data.temperature < 5 || data.temperature > 30) score -= 15;
        
        // Wind factor
        if (data.windSpeed > 15) score -= 40;
        else if (data.windSpeed > 10) score -= 20;
        else if (data.windSpeed > 7) score -= 10;
        
        // Visibility factor
        if (data.visibility < 3) score -= 30;
        else if (data.visibility < 5) score -= 15;
        
        // Weather description factor
        if (data.description.includes('비') || data.description.includes('눈')) score -= 25;
        if (data.description.includes('폭풍') || data.description.includes('태풍')) score -= 50;
        
        if (score >= 80) return 'good';
        if (score >= 60) return 'caution';
        if (score >= 40) return 'warning';
        return 'danger';
    }
    
    showLoading() {
        document.getElementById('weatherLoading').style.display = 'block';
        document.getElementById('weatherContent').style.display = 'none';
        document.getElementById('weatherError').style.display = 'none';
    }
    
    hideLoading() {
        document.getElementById('weatherLoading').style.display = 'none';
    }
    
    showError(message) {
        document.getElementById('weatherLoading').style.display = 'none';
        document.getElementById('weatherContent').style.display = 'none';
        
        const errorElement = document.getElementById('weatherError');
        errorElement.style.display = 'block';
        errorElement.querySelector('p').textContent = message;
        
        lucide.createIcons();
    }
    
    updateLocation(newLocation) {
        this.location = newLocation;
        this.fetchWeather(newLocation);
    }
}

// Initialize weather widget when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const weatherContainer = document.getElementById('weatherWidget');
    if (weatherContainer) {
        window.weatherWidget = new WeatherWidget('weatherWidget', {
            location: '서울특별시',
            onWeatherUpdate: (data) => {
                console.log('Weather updated:', data);
                
                // Store weather data for use in other components
                if (window.KCAApp) {
                    KCAApp.Storage.set('lastWeatherData', {
                        data: data,
                        timestamp: Date.now()
                    });
                }
            }
        });
    }
});

// CSS for weather widget (inject into head)
const weatherWidgetStyles = `
    <style>
        .weather-widget-content {
            background: white;
            border-radius: 0.5rem;
            box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
            border: 1px solid var(--gray-200);
            overflow: hidden;
        }
        
        .weather-header {
            padding: 1rem;
            background: linear-gradient(135deg, var(--primary-50), var(--blue-50));
            border-bottom: 1px solid var(--gray-200);
        }
        
        .weather-location {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-weight: 600;
            color: var(--gray-900);
            margin-bottom: 0.25rem;
        }
        
        .weather-location i {
            width: 1rem;
            height: 1rem;
            color: var(--primary-600);
        }
        
        .weather-update-time {
            font-size: 0.75rem;
            color: var(--gray-500);
        }
        
        .weather-main {
            display: flex;
            align-items: center;
            padding: 1.5rem;
            gap: 1rem;
        }
        
        .weather-icon {
            width: 3rem;
            height: 3rem;
            color: var(--primary-600);
            flex-shrink: 0;
        }
        
        .weather-icon i {
            width: 100%;
            height: 100%;
        }
        
        .weather-temp {
            display: flex;
            align-items: baseline;
            gap: 0.25rem;
            flex-grow: 1;
        }
        
        .current-temp {
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--gray-900);
        }
        
        .temp-unit {
            font-size: 1.25rem;
            color: var(--gray-600);
        }
        
        .weather-desc {
            font-size: 1rem;
            color: var(--gray-600);
            margin-left: auto;
        }
        
        .weather-details {
            padding: 0 1.5rem 1rem;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 0.75rem;
        }
        
        .weather-detail-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.875rem;
        }
        
        .weather-detail-item i {
            width: 1rem;
            height: 1rem;
            color: var(--gray-500);
            flex-shrink: 0;
        }
        
        .weather-detail-item span:last-child {
            margin-left: auto;
            font-weight: 600;
            color: var(--gray-900);
        }
        
        .weather-safety-indicator {
            padding: 1rem 1.5rem;
            border-top: 1px solid var(--gray-200);
        }
        
        .safety-level {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.75rem;
            border-radius: 0.375rem;
            font-size: 0.875rem;
            font-weight: 500;
        }
        
        .safety-level i {
            width: 1rem;
            height: 1rem;
            flex-shrink: 0;
        }
        
        .safety-good {
            background-color: var(--success-50);
            color: var(--success-700);
            border: 1px solid var(--success-200);
        }
        
        .safety-caution {
            background-color: var(--warning-50);
            color: var(--warning-700);
            border: 1px solid var(--warning-200);
        }
        
        .safety-warning {
            background-color: var(--warning-50);
            color: var(--warning-700);
            border: 1px solid var(--warning-200);
        }
        
        .safety-danger {
            background-color: var(--danger-50);
            color: var(--danger-700);
            border: 1px solid var(--danger-200);
        }
        
        .weather-error {
            padding: 2rem;
            text-align: center;
            color: var(--gray-600);
        }
        
        .weather-error i {
            width: 2rem;
            height: 2rem;
            color: var(--danger-500);
            margin-bottom: 0.5rem;
        }
        
        .retry-btn {
            margin-top: 1rem;
            padding: 0.5rem 1rem;
            background-color: var(--primary-600);
            color: white;
            border: none;
            border-radius: 0.375rem;
            cursor: pointer;
            font-size: 0.875rem;
            transition: background-color 0.2s;
        }
        
        .retry-btn:hover {
            background-color: var(--primary-700);
        }
        
        @media (min-width: 640px) {
            .weather-details {
                grid-template-columns: repeat(4, 1fr);
            }
            
            .weather-main {
                padding: 2rem;
            }
        }
    </style>
`;

// Inject styles
document.head.insertAdjacentHTML('beforeend', weatherWidgetStyles);