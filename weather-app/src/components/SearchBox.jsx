import { useWeather } from "../contexts/weatherContext"

const InputBox = () => {
  const { setLocation, searchResults, setLocationData, location } = useWeather()

  const handleSubmit = e => {
    e.preventDefault()
    setLocationData(searchResults[0])
    setLocation(searchResults[0]?.name)
  }

  return (
    <form
      className="w-full max-w-2xl flex flex-col gap-3 sm:flex-row"
      onSubmit={handleSubmit}
    >
      <label className="bg-neutral-800 p-3 rounded-lg flex-1 relative">
        <input
          type="text"
          placeholder="Search for a place..."
          className="focus:outline-0"
          value={location}
          onChange={e => {
            const suggestionsList = e.target
              .closest("label")
              .querySelector("ul")

            suggestionsList?.style.setProperty("opacity", "100")
            suggestionsList?.style.setProperty("pointer-events", "auto")
            // setPlace(e.target.value)
            setLocation(e.target.value)
          }}
          onBlur={e => {
            const suggestionsList = e.target
              .closest("label")
              .querySelector("ul")

            document.addEventListener("click", evt => {
              if (evt.target.closest("ul") === suggestionsList) return

              suggestionsList?.style.setProperty("opacity", "0")
              suggestionsList?.style.setProperty("pointer-events", "none")
            })
          }}
        />
        {location && searchResults?.length > 0 && (
          <ul className="absolute bg-neutral-800 left-0 top-full w-full mt-1 p-3 rounded-lg space-y-2 duration-300 transition-opacity">
            {searchResults?.map(result => (
              <li
                key={result.id}
                className="hover:bg-neutral-700 px-2 py-1 rounded-md cursor-pointer"
                onClick={() => {
                  setLocation(result.name)
                  setLocationData(result)
                }}
                // tabIndex={3}
              >
                {result.name}, {result.country}
              </li>
            ))}
          </ul>
        )}
      </label>
      <button type="submit" className="bg-blue-500 p-3 rounded-lg">
        Search
      </button>
    </form>
  )
}
export default InputBox
