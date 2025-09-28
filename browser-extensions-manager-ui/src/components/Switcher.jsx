import { useState } from "react"

const Switcher = ({ isActive, handleSwitch }) => {
  const [isChecked, setIsChecked] = useState(isActive)

  // const handleCheckboxChange = () => {
  //   setIsChecked(!isChecked)
  // }

  return (
    <>
      <label className="flex cursor-pointer select-none items-center">
        <div className="relative">
          <input
            type="checkbox"
            checked={isActive}
            onChange={handleSwitch}
            className="sr-only"
          />
          <div
            className={`block h-6 w-10 rounded-full ${
              isActive ? "bg-red-500" : "bg-neutral-300"
            }`}
          />
          <div
            className={`absolute top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-white transition ${
              isActive ? "right-1" : "left-1"
            }`}
          />
        </div>
      </label>
    </>
  )
}
export default Switcher
