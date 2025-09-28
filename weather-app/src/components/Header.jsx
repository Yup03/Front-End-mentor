import { useState } from "react"
import { useWeather } from "../contexts/weatherContext"

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const { isImperial, setIsImperial } = useWeather()

  return (
    <header className="flex items-center justify-between container mx-auto pt-12 mb-16 px-3">
      <img src="./images/logo.svg" alt="App logo" />
      <div className="text-base relative">
        <button
          className="flex items-center gap-2 rounded-lg px-4 py-3 bg-neutral-800 mb-2 cursor-pointer"
          onClick={() => setIsDropdownOpen(c => !c)}
        >
          <span>Units</span>
          <img src="./images/icon-dropdown.svg" alt="Icon" />
        </button>
        {isDropdownOpen && (
          <div
            className="bg-neutral-800 border border-neutral-600 px-2 py-1.5 rounded-lg absolute right-0 min-w-3xs"
            // onBlur={() => setIsDropdownOpen(false)}
            tabIndex={0}
          >
            <button
              className="px-2 py-2.5 mb-2 cursor-pointer hover:bg-neutral-700 rounded-lg w-full text-left"
              onClick={() => {
                setIsImperial(c => !c)
                setIsDropdownOpen(false)
              }}
            >
              Switch to {isImperial ? "Metric" : "Imperial"}
            </button>
            <div className="flex flex-col">
              <small className="mb-1 text-neutral-300 px-2">Temperature</small>
              <span
                className={`px-2 py-2.5 flex justify-between items-center rounded-lg ${
                  !isImperial ? "bg-neutral-700" : "bg-none"
                }`}
              >
                Celsius(°C)
                {!isImperial && (
                  <img src="./images/icon-checkmark.svg" alt="Icon" />
                )}
              </span>
              <span
                className={`px-2 py-2.5 flex justify-between items-center rounded-lg ${
                  isImperial ? "bg-neutral-700" : "bg-none"
                }`}
              >
                Fahrenheit(°F)
                {isImperial && (
                  <img src="./images/icon-checkmark.svg" alt="Icon" />
                )}
              </span>
            </div>
            <hr className="mb-2.5 text-neutral-600" />
            <div className="flex flex-col">
              <small className="mb-1 text-neutral-300 px-2">Wind Speed</small>
              <span
                className={`px-2 py-2.5 flex justify-between items-center rounded-lg ${
                  !isImperial ? "bg-neutral-700" : "bg-none"
                }`}
              >
                km/h
                {!isImperial && (
                  <img src="./images/icon-checkmark.svg" alt="Icon" />
                )}
              </span>
              <span
                className={`px-2 py-2.5 flex justify-between items-center rounded-lg ${
                  isImperial ? "bg-neutral-700" : "bg-none"
                }`}
              >
                mph
                {isImperial && (
                  <img src="./images/icon-checkmark.svg" alt="Icon" />
                )}
              </span>
            </div>
            <hr className="mb-2.5 text-neutral-600" />
            <div className="flex flex-col">
              <small className="mb-1 text-neutral-300 px-2">
                Precipitations
              </small>
              <span
                className={`px-2 py-2.5 flex justify-between items-center rounded-lg ${
                  !isImperial ? "bg-neutral-700" : "bg-none"
                }`}
              >
                Millimeters(mm)
                {!isImperial && (
                  <img src="./images/icon-checkmark.svg" alt="Icon" />
                )}
              </span>
              <span
                className={`px-2 py-2.5 flex justify-between items-center rounded-lg ${
                  isImperial ? "bg-neutral-700" : "bg-none"
                }`}
              >
                Inches(in)
                {isImperial && (
                  <img src="./images/icon-checkmark.svg" alt="Icon" />
                )}
              </span>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
export default Header
