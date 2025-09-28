import { useState } from "react"
import { useWeather } from "../contexts/weatherContext"

const HourlyForecast = () => {
  const [displayedDay, setDisplayedDay] = useState(() => {
    return new Date()
      .toLocaleDateString("en-US", { weekday: "long" })
      .toLowerCase()
  })
  const { hourlyWeather, weatherCodeIcons } = useWeather()

  const formatedData = hourlyWeather.time?.map((time, index) => {
    return {
      day: new Date(time).toLocaleDateString("en-US", {
        weekday: "long",
      }),
      hour: new Date(time).getHours(),
      temp: hourlyWeather.temperature_2m[index],
      weatherCode: hourlyWeather.weather_code[index],
    }
  })

  const displayedData = formatedData?.filter(
    obj =>
      obj.day.toLowerCase() === displayedDay && obj.hour >= 15 && obj.hour <= 22
  )

  return (
    <div className="lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:row-end-4 bg-neutral-800 space-y-4 p-6 rounded-xl">
      <div className="flex items-center justify-between">
        <h2 className="">Hourly forecast</h2>
        <select
          value={displayedDay}
          onChange={e => setDisplayedDay(e.target.value)}
        >
          <option value="monday">monday</option>
          <option value="tuesday">tuesday</option>
          <option value="wednesday">wednesday</option>
          <option value="thursday">thursday</option>
          <option value="friday">friday</option>
          <option value="saturday">saturday</option>
          <option value="sunday">sunday</option>
        </select>
      </div>
      <ul className="space-y-4 overflow-clip">
        {/* <li className="flex items-center justify-between bg-neutral-700 px-2 py-3 rounded-md">
          <div className="flex items-center gap-4">
            <img
              src="./images/icon-snow.webp"
              alt="Icon"
              className="h-10 w-10"
            />
            <span className="uppercase">3 pm</span>
          </div>
          <span>20°</span>
        </li> */}
        {displayedData?.map((obj, index) => {
          return (
            <li
              className="flex items-center justify-between bg-neutral-700 px-2 py-3 rounded-md  "
              key={index}
            >
              <div className="flex items-center gap-4">
                <img
                  src={`./images/${weatherCodeIcons[obj.weatherCode]}`}
                  alt="Icon"
                  className="h-10 w-10"
                />
                <span className="uppercase">{obj.hour}:00</span>
              </div>
              <span>{Math.round(obj.temp)}°</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
export default HourlyForecast
