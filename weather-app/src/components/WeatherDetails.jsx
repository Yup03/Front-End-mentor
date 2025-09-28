import { useWeather } from "../contexts/weatherContext"

const WeatherDetails = () => {
  const {
    currentWeather: {
      precipitation,
      relative_humidity_2m,
      wind_speed_10m,
      apparent_temperature,
    },
    currentUnits: {
      precipitation: precipUnit,
      relative_humidity_2m: humUnit,
      wind_speed_10m: windUnit,
      apparent_temperature: feelUnit,
    },
  } = useWeather()
  return (
    <ul className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-6 lg:col-span-8">
      <li className="flex flex-col items-center bg-neutral-800 border border-neutral-600 rounded-lg p-5">
        <span className="text-neutral-200 text-base lg:text-lg">
          Feels Like
        </span>
        <p className="text-2xl mt-2">
          {Math.round(apparent_temperature)}
          {feelUnit}
        </p>
      </li>
      <li className="flex flex-col items-center bg-neutral-800 border border-neutral-600 rounded-lg p-5">
        <span className="text-neutral-200 text-base lg:text-lg">Humidity</span>
        <p className="text-2xl mt-2">
          {Math.round(relative_humidity_2m)}
          {humUnit}
        </p>
      </li>
      <li className="flex flex-col items-center bg-neutral-800 border border-neutral-600 rounded-lg p-5">
        <span className="text-neutral-200 text-base lg:text-lg">Wind</span>
        <p className="text-2xl mt-2">
          {Math.round(wind_speed_10m)}
          {windUnit}
        </p>
      </li>
      <li className="flex flex-col items-center bg-neutral-800 border border-neutral-600 rounded-lg p-5">
        <span className="text-neutral-200 text-base lg:text-lg">
          Precipitation
        </span>
        <p className="text-2xl mt-2">
          {Math.round(precipitation)}
          {precipUnit}
        </p>
      </li>
    </ul>
  )
}
export default WeatherDetails
