import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react"

const WeatherContext = createContext(null)

const weatherCodeIcons = {
  0: "icon-sunny.webp",
  1: "icon-sunny.webp",
  2: "icon-partly-cloudy.webp",
  3: "icon-overcast.webp",
  45: "icon-fog.webp",
  48: "icon-fog.webp",
  51: "icon-drizzle.webp",
  53: "icon-drizzle.webp",
  55: "icon-drizzle.webp",
  56: "icon-drizzle.webp",
  57: "icon-drizzle.webp",
  61: "icon-rain.webp",
  63: "icon-rain.webp",
  65: "icon-rain.webp",
  66: "icon-rain.webp",
  67: "icon-rain.webp",
  71: "icon-snow.webp",
  73: "icon-snow.webp",
  75: "icon-snow.webp",
  77: "icon-snow.webp",
  80: "icon-rain.webp",
  81: "icon-rain.webp",
  82: "icon-rain.webp",
  85: "icon-snow.webp",
  86: "icon-snow.webp",
  95: "icon-storm.webp",
  96: "icon-storm.webp",
  99: "icon-storm.webp",
}

function WeatherProvider({ children }) {
  const [weatherData, setWeatherData] = useState(null)
  const [location, setLocation] = useState("")
  const [searchResults, setSearchResults] = useState([])
  const [locationData, setLocationData] = useState({})
  const [isImperial, setIsImperial] = useState(false)

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const currentWeather = weatherData?.current || {}
  const currentUnits = weatherData?.current_units || {}
  const dailyWeather = weatherData?.daily || {}
  const dailyUnits = weatherData?.daily_units || {}
  const hourlyWeather = weatherData?.hourly || {}
  const hourlyUnits = weatherData?.hourly_units || {}

  const fetchLocation = useCallback(async () => {
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${location}&count=4`
      )
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch location data")
      }

      setSearchResults(data.results)
      // setLocationData(data.results[0])
    } catch (error) {
      console.error("Error fetching location data:", error)
    }
  }, [location])

  const fetchWeather = useCallback(async () => {
    setIsLoading(true)

    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${
          locationData?.latitude
        }&longitude=${
          locationData?.longitude
        }&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,apparent_temperature,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&hourly=temperature_2m,weather_code&temperature_unit=${
          isImperial ? "fahrenheit" : "celsius"
        }&windspeed_unit=${isImperial ? "mph" : "kmh"}&precipitation_unit=${
          isImperial ? "inch" : "mm"
        }`
      )
      const data = await res.json()

      if (!res.ok) {
        setError(error.message)
        throw new Error(data.message || "Failed to fetch weather data")
      }

      setWeatherData(data)
      setError("")
    } catch (error) {
      console.error("Error fetching weather data:", error)
      setError(error.message)
    } finally {
      setIsLoading(false)
    }
  }, [locationData?.latitude, locationData?.longitude, isImperial, error])

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(position => {
        console.log(position)

        setLocationData({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          name: "Current Location",
        })
      })
    } else {
      setError("Geolocation is not available")
    }
  }, [])

  useEffect(() => {
    fetchLocation()
  }, [fetchLocation, fetchWeather, isImperial])
  useEffect(() => {
    fetchWeather()
    console.log("fetching weather")
  }, [fetchWeather, isImperial])

  return (
    <WeatherContext.Provider
      value={{
        currentWeather,
        currentUnits,
        dailyWeather,
        dailyUnits,
        hourlyWeather,
        hourlyUnits,
        weatherCodeIcons,
        locationData,
        location,
        setLocation,
        fetchLocation,
        searchResults,
        setLocationData,
        isImperial,
        setIsImperial,
        isLoading,
        error,
      }}
    >
      {children}
    </WeatherContext.Provider>
  )
}

function useWeather() {
  const context = useContext(WeatherContext)

  if (context === undefined) {
    throw new Error("useWeather must be used within a WeatherProvider")
  }
  return context
}

export { WeatherProvider, useWeather }
