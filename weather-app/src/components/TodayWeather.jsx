import { useWeather } from "../contexts/weatherContext"

const TodayWeather = () => {
  const {
    currentWeather: { temperature_2m, time, weather_code },
    isLoading,
    weatherCodeIcons,
    locationData: { name, country },
  } = useWeather()

  return (
    <div className="md:bg-[url(./images/bg-today-large.svg)] bg-[url(./images/bg-today-small.svg)] bg-no-repeat bg-cover bg-gradient-to-r from-blue-500 to-blue-700 py-20 md:px-6 col-span-8 gap-8 rounded-xl flex flex-col md:flex-row items-center md:justify-between">
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <>
          <div className="space-y-3">
            <h2 className="text-2xl font-bold">
              {name}, {country}
            </h2>
            <p className="opacity-80">
              {new Date(time)?.toLocaleString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
          <div className="flex items-center">
            <img
              src={`./images/${weatherCodeIcons[weather_code]}`}
              className="w-32 h-32"
            />
            <p className="text-8xl font-bold">
              <em>{Math.round(temperature_2m)}°</em>
            </p>
          </div>
        </>
      )}
    </div>
  )
}
export default TodayWeather
