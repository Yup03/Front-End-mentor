import { useWeather } from "../contexts/weatherContext"

const DailyForecast = () => {
  const {
    dailyWeather: {
      time,
      temperature_2m_max,
      temperature_2m_min,
      weather_code,
    },
    weatherCodeIcons,
  } = useWeather()

  return (
    <div className="lg:col-span-8 text-xl font-semibold">
      <h2 className="mb-5 mt-2.5">Daily forecast</h2>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(90px,1fr))] gap-6 lg:col-span-8">
        {time?.map((day, index) => {
          return (
            <li
              className="flex flex-col items-center bg-neutral-800 border border-neutral-600 rounded-lg p-5"
              key={day}
            >
              <h4 className="text-neutral-200 text-base lg:text-lg">
                {new Intl.DateTimeFormat("en-US", {
                  weekday: "long",
                }).format(new Date(day))}
              </h4>
              <img
                src={`./images/${weatherCodeIcons[weather_code[index]]}`}
                alt="Icon weather"
                className="w-15 h-15"
              />
              <div className="flex text-base justify-between font-normal w-full">
                <p>{Math.round(temperature_2m_max[index])}°</p>
                <p>{Math.round(temperature_2m_min[index])}°</p>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
export default DailyForecast
