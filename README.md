# 🌤️ Weather App

A modern, responsive weather application built with HTML, CSS, and JavaScript. Get real-time weather information for any city worldwide with beautiful animations and intuitive design.

## ✨ Features

### 🌍 **Weather Information**
- **Current Weather**: Temperature, feels like, humidity, wind speed, visibility
- **Location Details**: City name, country, current date and time
- **Weather Icons**: Dynamic icons based on weather conditions
- **Real-time Data**: Live weather data from OpenWeatherMap API

### 📱 **Search & Location**
- **City Search**: Search for any city worldwide
- **Geolocation**: Use your current location for weather data
- **Recent Searches**: Quick access to previously searched cities
- **Auto-complete**: Smart search suggestions

### 📊 **Forecasts**
- **Hourly Forecast**: 24-hour weather predictions
- **5-Day Forecast**: Extended weather outlook
- **Detailed Information**: Temperature, conditions, and more

### 🎨 **Design & UX**
- **Modern UI**: Clean, glassmorphism design
- **Responsive Layout**: Works perfectly on all devices
- **Smooth Animations**: Beautiful transitions and effects
- **Background Animation**: Floating clouds and rotating sun
- **Dark/Light Theme**: Adaptive color schemes

### ⚡ **Performance**
- **Fast Loading**: Optimized for quick response times
- **Offline Support**: Service worker for offline functionality
- **Caching**: Local storage for recent searches
- **Error Handling**: Graceful error messages and fallbacks

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection for API calls
- OpenWeatherMap API key (free)

### Installation

1. **Clone or Download** the project files
2. **Get API Key**:
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Get your API key from the dashboard

3. **Configure API Key**:
   - Open `script.js`
   - Replace `'YOUR_API_KEY'` with your actual API key:
   ```javascript
   this.apiKey = 'your_actual_api_key_here';
   ```

4. **Run the App**:
   - Open `index.html` in your web browser
   - Or serve it using a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

## 📁 Project Structure

```
weather-app/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript functionality
├── README.md           # Project documentation
└── assets/             # Images and icons (if any)
```

## 🔧 API Integration

### OpenWeatherMap API
The app uses OpenWeatherMap's free API for weather data:

- **Current Weather**: `/weather` endpoint
- **5-Day Forecast**: `/forecast` endpoint
- **Units**: Metric (Celsius, km/h)
- **Rate Limit**: 60 calls/minute (free tier)

### API Endpoints Used
```javascript
// Current weather
https://api.openweathermap.org/data/2.5/weather?q={city}&appid={api_key}&units=metric

// 5-day forecast
https://api.openweathermap.org/data/2.5/forecast?q={city}&appid={api_key}&units=metric

// Weather by coordinates
https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={api_key}&units=metric
```

## 🎯 Usage

### Basic Search
1. Enter a city name in the search box
2. Press Enter or click the search button
3. View current weather and forecasts

### Location Services
1. Click "Use My Location" button
2. Allow location access when prompted
3. Get weather for your current location

### Recent Searches
- Click on any recent search to quickly load that city's weather
- Recent searches are saved locally in your browser

### Keyboard Shortcuts
- `Ctrl + K`: Focus on search input
- `Enter`: Search for weather

## 🎨 Customization

### Colors and Themes
Modify the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #f093fb;
    --text-color: #333;
    --background-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
}
```

### Weather Icons
The app uses Font Awesome icons. You can customize the icon mapping in the `getWeatherIcon()` method in `script.js`.

### Animations
Adjust animation timing and effects in the CSS keyframes:
```css
@keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
}
```

## 📱 Responsive Design

The app is fully responsive and works on:
- **Desktop**: Full-featured experience
- **Tablet**: Optimized layout for medium screens
- **Mobile**: Touch-friendly interface
- **Small screens**: Compact design for phones

## 🔒 Privacy & Security

- **No Data Collection**: The app doesn't collect or store personal data
- **Local Storage**: Recent searches are stored locally in your browser
- **HTTPS Required**: API calls require secure connections
- **Location Privacy**: Location data is only used for weather requests

## 🛠️ Browser Support

- **Chrome**: 60+
- **Firefox**: 55+
- **Safari**: 12+
- **Edge**: 79+
- **Mobile Browsers**: iOS Safari, Chrome Mobile

## 🐛 Troubleshooting

### Common Issues

1. **"City not found" Error**:
   - Check spelling of city name
   - Try using country code (e.g., "London, UK")
   - Ensure internet connection

2. **Location Not Working**:
   - Check browser permissions
   - Ensure HTTPS connection (required for geolocation)
   - Try refreshing the page

3. **API Errors**:
   - Verify API key is correct
   - Check API key usage limits
   - Ensure API key is active

4. **Styling Issues**:
   - Clear browser cache
   - Check for CSS conflicts
   - Verify all files are loaded

### Debug Mode
Open browser console (F12) to see:
- API request logs
- Error messages
- Performance metrics

## 🔮 Future Enhancements

- [ ] **Weather Maps**: Interactive weather maps
- [ ] **Weather Alerts**: Severe weather notifications
- [ ] **Multiple Units**: Fahrenheit/Celsius toggle
- [ ] **Weather History**: Historical weather data
- [ ] **Weather Widgets**: Embeddable weather widgets
- [ ] **Push Notifications**: Weather updates
- [ ] **Offline Mode**: Cached weather data
- [ ] **Weather Photos**: User-submitted weather photos

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section
2. Review the browser console for errors
3. Verify your API key configuration
4. Test with a different city or location

## 🙏 Acknowledgments

- **OpenWeatherMap**: For providing the weather API
- **Font Awesome**: For the beautiful weather icons
- **Google Fonts**: For the Inter font family
- **CSS Grid & Flexbox**: For responsive layouts

---

**Built with ❤️ using HTML, CSS & JavaScript**

*Get accurate weather information anytime, anywhere! 🌤️*
