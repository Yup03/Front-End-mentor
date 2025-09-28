import DailyForecast from "./DailyForecast"
import HourlyForecast from "./HourlyForecast"
import TodayWeather from "./TodayWeather"
import WeatherDetails from "./WeatherDetails"
import { ClockLoader } from "react-spinners"
import { useWeather } from "./../contexts/weatherContext"

const WeatherBox = () => {
  const { isLoading, error } = useWeather()

  if (error && !isLoading) {
    return (
      <div className="flex items-center justify-center w-full px-10">
        <p className="font-bold text-2xl">No search result found!</p>
      </div>
    )
  }

  // if (isLoading) {
  //   return (
  //     <div className="flex items-center justify-center w-full p-10">
  //       <ClockLoader
  //         // loading={isLoading}
  //         className="text-amber-50"
  //         color="hsl(0, 0%, 100%)"
  //         size={100}
  //       />
  //     </div>
  //   )
  // }

  return (
    <section className="lg:grid lg:grid-cols-12 lg:gap-x-8 lg:gap-y-6 mb-20 space-y-6 lg:space-y-0">
      {/* Today */}
      <TodayWeather />
      <WeatherDetails />

      {/* Daily */}
      <DailyForecast />
      {/* Hourly */}
      <HourlyForecast />
    </section>
  )
}
export default WeatherBox
