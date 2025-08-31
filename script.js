// Weather App JavaScript

class WeatherApp {
    constructor() {
        // For demo purposes, we'll use a free API key or show sample data
        this.apiKey = 'demo'; // This will show sample data
        this.baseUrl = 'https://api.openweathermap.org/data/2.5';
        this.recentSearches = JSON.parse(localStorage.getItem('recentSearches')) || [];
        
        this.initializeElements();
        this.addEventListeners();
        this.loadRecentSearches();
        this.updateCurrentDate();
        
        // Show demo data immediately
        this.showDemoData();
    }

    initializeElements() {
        // Search elements
        this.searchInput = document.getElementById('searchInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.locationBtn = document.getElementById('locationBtn');

        // Display elements
        this.loadingSpinner = document.getElementById('loadingSpinner');
        this.errorMessage = document.getElementById('errorMessage');
        this.errorText = document.getElementById('errorText');
        this.currentWeather = document.getElementById('currentWeather');
        this.hourlyForecast = document.getElementById('hourlyForecast');
        this.dailyForecast = document.getElementById('dailyForecast');

        // Current weather elements
        this.cityName = document.getElementById('cityName');
        this.countryName = document.getElementById('countryName');
        this.currentDate = document.getElementById('currentDate');
        this.weatherIcon = document.getElementById('weatherIcon');
        this.temperature = document.getElementById('temperature');
        this.weatherDescription = document.getElementById('weatherDescription');
        this.feelsLike = document.getElementById('feelsLike');
        this.humidity = document.getElementById('humidity');
        this.windSpeed = document.getElementById('windSpeed');
        this.visibility = document.getElementById('visibility');

        // Forecast elements
        this.hourlyList = document.getElementById('hourlyList');
        this.dailyList = document.getElementById('dailyList');
        this.recentList = document.getElementById('recentList');
    }

    addEventListeners() {
        // Search functionality
        this.searchBtn.addEventListener('click', () => this.searchWeather());
        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.searchWeather();
        });

        // Location functionality
        this.locationBtn.addEventListener('click', () => this.getCurrentLocation());

        // Recent searches
        this.recentList.addEventListener('click', (e) => {
            if (e.target.classList.contains('recent-item')) {
                this.searchInput.value = e.target.textContent;
                this.searchWeather();
            }
        });
    }

    async searchWeather() {
        const city = this.searchInput.value.trim();
        if (!city) return;

        this.showLoading();
        this.hideError();

        // For demo purposes, show sample data instead of making API calls
        if (this.apiKey === 'demo') {
            setTimeout(() => {
                this.showDemoDataForCity(city);
                this.addToRecentSearches(city);
            }, 1000);
            return;
        }

        try {
            const weatherData = await this.getWeatherData(city);
            const forecastData = await this.getForecastData(city);
            
            this.displayWeather(weatherData);
            this.displayHourlyForecast(forecastData);
            this.displayDailyForecast(forecastData);
            this.addToRecentSearches(city);
            
            this.showWeather();
        } catch (error) {
            this.showError('City not found. Please check the spelling and try again.');
        }
    }

    async getCurrentLocation() {
        this.showLoading();
        this.hideError();

        // Check if geolocation is supported
        if (!navigator.geolocation) {
            this.showError('Geolocation is not supported by your browser.');
            return;
        }

        try {
            // Get current position
            const position = await this.getCurrentPosition();
            const { latitude, longitude } = position.coords;
            
            // For demo mode, show sample data for a city based on coordinates
            if (this.apiKey === 'demo') {
                setTimeout(() => {
                    // Determine a demo city based on coordinates (simplified)
                    const demoCity = this.getDemoCityFromCoords(latitude, longitude);
                    this.showDemoDataForCity(demoCity);
                }, 1000);
                return;
            }

            // For real API, fetch actual weather data
            const weatherData = await this.getWeatherDataByCoords(latitude, longitude);
            const forecastData = await this.getForecastDataByCoords(latitude, longitude);
            
            this.displayWeather(weatherData);
            this.displayHourlyForecast(forecastData);
            this.displayDailyForecast(forecastData);
            
            this.showWeather();
        } catch (error) {
            console.error('Location error:', error);
            if (error.code === 1) {
                this.showError('Location access denied. Please allow location access in your browser settings.');
            } else if (error.code === 2) {
                this.showError('Location unavailable. Please try again.');
            } else if (error.code === 3) {
                this.showError('Location request timed out. Please try again.');
            } else {
                this.showError('Unable to get your location. Please check your permissions and try again.');
            }
        }
    }

    getDemoCityFromCoords(lat, lon) {
        // Simple mapping of coordinates to demo cities
        // This is a simplified version - in real app, you'd use reverse geocoding
        const demoCities = ['New York', 'London', 'Paris', 'Tokyo', 'Sydney', 'Mumbai', 'Dubai', 'Singapore', 'Toronto', 'Berlin'];
        
        // Use coordinates to pick a "deterministic" city for demo
        const index = Math.abs(Math.floor(lat + lon)) % demoCities.length;
        return demoCities[index];
    }

    getCurrentPosition() {
        return new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
                timeout: 10000,
                enableHighAccuracy: true
            });
        });
    }

    async getWeatherData(city) {
        const response = await fetch(
            `${this.baseUrl}/weather?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`
        );
        
        if (!response.ok) {
            throw new Error('City not found');
        }
        
        return await response.json();
    }

    async getWeatherDataByCoords(lat, lon) {
        const response = await fetch(
            `${this.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
        );
        
        if (!response.ok) {
            throw new Error('Weather data not available');
        }
        
        return await response.json();
    }

    async getForecastData(city) {
        const response = await fetch(
            `${this.baseUrl}/forecast?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`
        );
        
        if (!response.ok) {
            throw new Error('Forecast data not available');
        }
        
        return await response.json();
    }

    async getForecastDataByCoords(lat, lon) {
        const response = await fetch(
            `${this.baseUrl}/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
        );
        
        if (!response.ok) {
            throw new Error('Forecast data not available');
        }
        
        return await response.json();
    }

    displayWeather(data) {
        this.cityName.textContent = data.name;
        this.countryName.textContent = data.sys.country;
        this.temperature.textContent = Math.round(data.main.temp);
        this.weatherDescription.textContent = data.weather[0].description;
        this.feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
        this.humidity.textContent = `${data.main.humidity}%`;
        this.windSpeed.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`; // Convert m/s to km/h
        this.visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;

        // Set weather icon
        this.weatherIcon.className = `weather-icon-i ${this.getWeatherIcon(data.weather[0].id)}`;
    }

    displayHourlyForecast(data) {
        this.hourlyList.innerHTML = '';
        
        // Get next 24 hours (8 forecasts, 3-hour intervals)
        const hourlyData = data.list.slice(0, 8);
        
        hourlyData.forEach(item => {
            const time = new Date(item.dt * 1000);
            const hour = time.getHours();
            const timeString = hour === 0 ? '12 AM' : hour > 12 ? `${hour - 12} PM` : `${hour} AM`;
            
            const hourlyItem = document.createElement('div');
            hourlyItem.className = 'hourly-item fade-in';
            hourlyItem.innerHTML = `
                <div class="hourly-time">${timeString}</div>
                <div class="hourly-icon">
                    <i class="${this.getWeatherIcon(item.weather[0].id)}"></i>
                </div>
                <div class="hourly-temp">${Math.round(item.main.temp)}°</div>
            `;
            
            this.hourlyList.appendChild(hourlyItem);
        });
    }

    displayDailyForecast(data) {
        this.dailyList.innerHTML = '';
        
        // Group forecasts by day and get daily averages
        const dailyData = this.groupForecastsByDay(data.list);
        
        dailyData.forEach(day => {
            const date = new Date(day.date);
            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
            const monthDay = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            
            const dailyItem = document.createElement('div');
            dailyItem.className = 'daily-item fade-in';
            dailyItem.innerHTML = `
                <div class="daily-info">
                    <div class="daily-date">${dayName}, ${monthDay}</div>
                    <div class="daily-icon">
                        <i class="${this.getWeatherIcon(day.weatherId)}"></i>
                    </div>
                    <div class="daily-desc">${day.description}</div>
                </div>
                <div class="daily-temp">${Math.round(day.avgTemp)}°</div>
            `;
            
            this.dailyList.appendChild(dailyItem);
        });
    }

    groupForecastsByDay(forecastList) {
        const dailyGroups = {};
        
        forecastList.forEach(item => {
            const date = new Date(item.dt * 1000);
            const dayKey = date.toDateString();
            
            if (!dailyGroups[dayKey]) {
                dailyGroups[dayKey] = {
                    temps: [],
                    weatherIds: [],
                    descriptions: [],
                    date: date
                };
            }
            
            dailyGroups[dayKey].temps.push(item.main.temp);
            dailyGroups[dayKey].weatherIds.push(item.weather[0].id);
            dailyGroups[dayKey].descriptions.push(item.weather[0].description);
        });
        
        return Object.values(dailyGroups).map(group => ({
            date: group.date,
            avgTemp: group.temps.reduce((a, b) => a + b, 0) / group.temps.length,
            weatherId: this.getMostFrequent(group.weatherIds),
            description: this.getMostFrequent(group.descriptions)
        }));
    }

    getMostFrequent(arr) {
        const frequency = {};
        let maxFreq = 0;
        let mostFrequent = arr[0];
        
        arr.forEach(item => {
            frequency[item] = (frequency[item] || 0) + 1;
            if (frequency[item] > maxFreq) {
                maxFreq = frequency[item];
                mostFrequent = item;
            }
        });
        
        return mostFrequent;
    }

    getWeatherIcon(weatherId) {
        // Weather condition codes: https://openweathermap.org/weather-conditions
        if (weatherId >= 200 && weatherId < 300) return 'fas fa-bolt'; // Thunderstorm
        if (weatherId >= 300 && weatherId < 400) return 'fas fa-cloud-rain'; // Drizzle
        if (weatherId >= 500 && weatherId < 600) return 'fas fa-cloud-showers-heavy'; // Rain
        if (weatherId >= 600 && weatherId < 700) return 'fas fa-snowflake'; // Snow
        if (weatherId >= 700 && weatherId < 800) return 'fas fa-smog'; // Atmosphere
        if (weatherId === 800) return 'fas fa-sun'; // Clear
        if (weatherId >= 801 && weatherId < 900) return 'fas fa-cloud'; // Clouds
        return 'fas fa-question'; // Default
    }

    addToRecentSearches(city) {
        if (!this.recentSearches.includes(city)) {
            this.recentSearches.unshift(city);
            this.recentSearches = this.recentSearches.slice(0, 5); // Keep only 5 recent searches
            localStorage.setItem('recentSearches', JSON.stringify(this.recentSearches));
            this.loadRecentSearches();
        }
    }

    loadRecentSearches() {
        this.recentList.innerHTML = '';
        
        this.recentSearches.forEach(city => {
            const recentItem = document.createElement('div');
            recentItem.className = 'recent-item';
            recentItem.textContent = city;
            this.recentList.appendChild(recentItem);
        });
    }

    updateCurrentDate() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        this.currentDate.textContent = now.toLocaleDateString('en-US', options);
    }

    showLoading() {
        this.loadingSpinner.classList.remove('hidden');
        this.currentWeather.classList.add('hidden');
        this.hourlyForecast.classList.add('hidden');
        this.dailyForecast.classList.add('hidden');
    }

    showWeather() {
        this.loadingSpinner.classList.add('hidden');
        this.currentWeather.classList.remove('hidden');
        this.hourlyForecast.classList.remove('hidden');
        this.dailyForecast.classList.remove('hidden');
        
        // Add fade-in animation
        this.currentWeather.classList.add('fade-in');
        this.hourlyForecast.classList.add('fade-in');
        this.dailyForecast.classList.add('fade-in');
    }

    showError(message) {
        this.loadingSpinner.classList.add('hidden');
        this.errorText.textContent = message;
        this.errorMessage.classList.remove('hidden');
    }

    hideError() {
        this.errorMessage.classList.add('hidden');
    }

    // Utility function to format time
    formatTime(timestamp) {
        const date = new Date(timestamp * 1000);
        return date.toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit',
            hour12: true 
        });
    }

    // Utility function to format date
    formatDate(timestamp) {
        const date = new Date(timestamp * 1000);
        return date.toLocaleDateString('en-US', { 
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        });
    }

    // Demo data methods
    showDemoData() {
        this.showDemoDataForCity('New York');
    }

    showDemoDataForCity(city) {
        // Set current weather data
        this.cityName.textContent = city;
        this.countryName.textContent = this.getCountryForCity(city);
        this.temperature.textContent = this.getRandomTemp();
        this.weatherDescription.textContent = this.getRandomWeather();
        this.feelsLike.textContent = `${this.getRandomTemp()}°C`;
        this.humidity.textContent = `${this.getRandomHumidity()}%`;
        this.windSpeed.textContent = `${this.getRandomWindSpeed()} km/h`;
        this.visibility.textContent = `${this.getRandomVisibility()} km`;
        this.weatherIcon.className = `weather-icon-i ${this.getWeatherIconForDemo()}`;

        // Show hourly forecast
        this.displayDemoHourlyForecast();
        
        // Show daily forecast
        this.displayDemoDailyForecast();
        
        this.showWeather();
    }

    getCountryForCity(city) {
        const countries = {
            'New York': 'United States',
            'London': 'United Kingdom',
            'Paris': 'France',
            'Tokyo': 'Japan',
            'Sydney': 'Australia',
            'Mumbai': 'India',
            'Dubai': 'United Arab Emirates',
            'Singapore': 'Singapore',
            'Toronto': 'Canada',
            'Berlin': 'Germany'
        };
        return countries[city] || 'Unknown';
    }

    getRandomTemp() {
        return Math.floor(Math.random() * 30) + 5; // 5-35°C
    }

    getRandomWeather() {
        const weathers = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Heavy Rain', 'Snow', 'Foggy', 'Clear'];
        return weathers[Math.floor(Math.random() * weathers.length)];
    }

    getRandomHumidity() {
        return Math.floor(Math.random() * 40) + 40; // 40-80%
    }

    getRandomWindSpeed() {
        return Math.floor(Math.random() * 20) + 5; // 5-25 km/h
    }

    getRandomVisibility() {
        return (Math.random() * 5 + 5).toFixed(1); // 5-10 km
    }

    getWeatherIconForDemo() {
        const icons = ['fas fa-sun', 'fas fa-cloud-sun', 'fas fa-cloud', 'fas fa-cloud-rain', 'fas fa-cloud-showers-heavy', 'fas fa-snowflake', 'fas fa-smog'];
        return icons[Math.floor(Math.random() * icons.length)];
    }

    displayDemoHourlyForecast() {
        this.hourlyList.innerHTML = '';
        
        const hours = ['12 AM', '3 AM', '6 AM', '9 AM', '12 PM', '3 PM', '6 PM', '9 PM'];
        
        hours.forEach(hour => {
            const hourlyItem = document.createElement('div');
            hourlyItem.className = 'hourly-item fade-in';
            hourlyItem.innerHTML = `
                <div class="hourly-time">${hour}</div>
                <div class="hourly-icon">
                    <i class="${this.getWeatherIconForDemo()}"></i>
                </div>
                <div class="hourly-temp">${this.getRandomTemp()}°</div>
            `;
            
            this.hourlyList.appendChild(hourlyItem);
        });
    }

    displayDemoDailyForecast() {
        this.dailyList.innerHTML = '';
        
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May'];
        
        days.forEach((day, index) => {
            const dailyItem = document.createElement('div');
            dailyItem.className = 'daily-item fade-in';
            dailyItem.innerHTML = `
                <div class="daily-info">
                    <div class="daily-date">${day}, ${months[index]} ${index + 1}</div>
                    <div class="daily-icon">
                        <i class="${this.getWeatherIconForDemo()}"></i>
                    </div>
                    <div class="daily-desc">${this.getRandomWeather()}</div>
                </div>
                <div class="daily-temp">${this.getRandomTemp()}°</div>
            `;
            
            this.dailyList.appendChild(dailyItem);
        });
    }
}

// Initialize the weather app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const weatherApp = new WeatherApp();
    
    console.log('Weather App initialized! 🌤️');
    console.log('Demo mode active - showing sample weather data');
    console.log('To use real weather data, get a free API key from: https://openweathermap.org/api');
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        document.getElementById('searchInput').focus();
    }
});

// Add service worker for offline functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
