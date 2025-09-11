import React, { useState, useEffect } from 'react'
import { 
  MapPin, 
  Thermometer, 
  Wind, 
  Cloud, 
  Droplets, 
  Eye,
  Sun,
  CloudRain,
  Snowflake,
  Zap
} from 'lucide-react'

interface WeatherData {
  location: string
  temperature: number
  feelsLike: number
  humidity: number
  windSpeed: number
  visibility: number
  description: string
  icon: string
  pressure: number
  sunrise: string
  sunset: string
}

interface WeatherWidgetProps {
  location: string
  onWeatherUpdate?: (weather: WeatherData) => void
}

const WeatherWidget: React.FC<WeatherWidgetProps> = ({ location, onWeatherUpdate }) => {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // OpenWeatherMap API 키 (무료 계정으로 발급 가능)
  const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || 'YOUR_API_KEY_HERE'
  const API_BASE_URL = 'https://api.openweathermap.org/data/2.5'

  const fetchWeather = async (locationName: string) => {
    if (!locationName.trim()) return
    
    setLoading(true)
    setError(null)
    
    try {
      // 1. 먼저 위치 정보를 가져옴 (지오코딩)
      const geoResponse = await fetch(
        `http://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(locationName)}&limit=1&appid=${API_KEY}`
      )
      
      if (!geoResponse.ok) {
        throw new Error('위치 정보를 찾을 수 없습니다.')
      }
      
      const geoData = await geoResponse.json()
      
      if (geoData.length === 0) {
        throw new Error('입력한 위치를 찾을 수 없습니다.')
      }
      
      const { lat, lon, name, country } = geoData[0]
      
      // 2. 기상 정보 가져오기
      const weatherResponse = await fetch(
        `${API_BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=kr`
      )
      
      if (!weatherResponse.ok) {
        throw new Error('기상 정보를 가져올 수 없습니다.')
      }
      
      const weatherData = await weatherResponse.json()
      
      const weatherInfo: WeatherData = {
        location: `${name}, ${country}`,
        temperature: Math.round(weatherData.main.temp),
        feelsLike: Math.round(weatherData.main.feels_like),
        humidity: weatherData.main.humidity,
        windSpeed: Math.round(weatherData.wind.speed * 3.6), // m/s to km/h
        visibility: Math.round(weatherData.visibility / 1000), // m to km
        description: weatherData.weather[0].description,
        icon: weatherData.weather[0].icon,
        pressure: weatherData.main.pressure,
        sunrise: new Date(weatherData.sys.sunrise * 1000).toLocaleTimeString('ko-KR', { 
          hour: '2-digit', 
          minute: '2-digit' 
        }),
        sunset: new Date(weatherData.sys.sunset * 1000).toLocaleTimeString('ko-KR', { 
          hour: '2-digit', 
          minute: '2-digit' 
        })
      }
      
      setWeather(weatherInfo)
      onWeatherUpdate?.(weatherInfo)
      
    } catch (err) {
      setError(err instanceof Error ? err.message : '기상 정보를 가져오는 중 오류가 발생했습니다.')
      console.error('Weather fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  const getWeatherIcon = (iconCode: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      '01d': <Sun className="w-8 h-8 text-yellow-500" />,
      '01n': <Sun className="w-8 h-8 text-yellow-600" />,
      '02d': <Cloud className="w-8 h-8 text-gray-400" />,
      '02n': <Cloud className="w-8 h-8 text-gray-500" />,
      '03d': <Cloud className="w-8 h-8 text-gray-500" />,
      '03n': <Cloud className="w-8 h-8 text-gray-600" />,
      '04d': <Cloud className="w-8 h-8 text-gray-600" />,
      '04n': <Cloud className="w-8 h-8 text-gray-700" />,
      '09d': <CloudRain className="w-8 h-8 text-blue-500" />,
      '09n': <CloudRain className="w-8 h-8 text-blue-600" />,
      '10d': <CloudRain className="w-8 h-8 text-blue-400" />,
      '10n': <CloudRain className="w-8 h-8 text-blue-500" />,
      '11d': <Zap className="w-8 h-8 text-yellow-400" />,
      '11n': <Zap className="w-8 h-8 text-yellow-500" />,
      '13d': <Snowflake className="w-8 h-8 text-blue-300" />,
      '13n': <Snowflake className="w-8 h-8 text-blue-400" />,
      '50d': <Cloud className="w-8 h-8 text-gray-400" />,
      '50n': <Cloud className="w-8 h-8 text-gray-500" />
    }
    
    return iconMap[iconCode] || <Cloud className="w-8 h-8 text-gray-400" />
  }

  const getWindDirection = (degrees: number) => {
    const directions = ['북', '북동', '동', '남동', '남', '남서', '서', '북서']
    const index = Math.round(degrees / 45) % 8
    return directions[index]
  }

  useEffect(() => {
    if (location) {
      fetchWeather(location)
    }
  }, [location])

  if (loading) {
    return (
      <div className="card">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <span className="ml-3 text-gray-600">기상 정보를 가져오는 중...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="card">
        <div className="text-center py-6">
          <Cloud className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-red-600 mb-3">{error}</p>
          <button
            onClick={() => fetchWeather(location)}
            className="btn-secondary text-sm"
          >
            다시 시도
          </button>
        </div>
      </div>
    )
  }

  if (!weather) {
    return (
      <div className="card">
        <div className="text-center py-6">
          <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">위치를 입력하면 실시간 기상 정보를 확인할 수 있습니다.</p>
        </div>
      </div>
      )
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <MapPin className="w-5 h-5 mr-2 text-primary-600" />
          실시간 기상 정보
        </h3>
        <button
          onClick={() => fetchWeather(location)}
          className="text-sm text-primary-600 hover:text-primary-800"
        >
          새로고침
        </button>
      </div>

      {/* 현재 날씨 요약 */}
      <div className="text-center mb-6">
        <div className="flex justify-center mb-2">
          {getWeatherIcon(weather.icon)}
        </div>
        <h4 className="text-2xl font-bold text-gray-900 mb-1">
          {weather.temperature}°C
        </h4>
        <p className="text-gray-600 mb-2">{weather.description}</p>
        <p className="text-sm text-gray-500">
          체감온도 {weather.feelsLike}°C
        </p>
        <p className="text-sm text-gray-500">{weather.location}</p>
      </div>

      {/* 상세 기상 정보 */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <Thermometer className="w-5 h-5 text-red-500" />
          <div>
            <div className="text-sm text-gray-600">습도</div>
            <div className="font-medium">{weather.humidity}%</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <Wind className="w-5 h-5 text-blue-500" />
          <div>
            <div className="text-sm text-gray-600">풍속</div>
            <div className="font-medium">{weather.windSpeed} km/h</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <Eye className="w-5 h-5 text-purple-500" />
          <div>
            <div className="text-sm text-gray-600">가시거리</div>
            <div className="font-medium">{weather.visibility} km</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <Droplets className="w-5 h-5 text-blue-400" />
          <div>
            <div className="text-sm text-gray-600">기압</div>
            <div className="font-medium">{weather.pressure} hPa</div>
          </div>
        </div>
      </div>

      {/* 일출/일몰 정보 */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between text-sm text-gray-600">
          <div className="flex items-center">
            <Sun className="w-4 h-4 text-yellow-500 mr-2" />
            <span>일출: {weather.sunrise}</span>
          </div>
          <div className="flex items-center">
            <Sun className="w-4 h-4 text-orange-500 mr-2" />
            <span>일몰: {weather.sunset}</span>
          </div>
        </div>
      </div>

      {/* API 키 안내 */}
      <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-xs text-yellow-800">
          💡 <strong>참고:</strong> OpenWeatherMap API 키가 필요합니다. 
          <a 
            href="https://openweathermap.org/api" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline ml-1"
          >
            무료로 발급받기
          </a>
        </p>
      </div>
    </div>
  )
}

export default WeatherWidget
