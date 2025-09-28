import Header from "./components/Header"
import SearchBox from "./components/SearchBox"
import WeatherBox from "./components/WeatherBox"

const App = () => {
  return (
    <>
      <Header />
      <main className="container mx-auto px-3">
        <section className="flex flex-col items-center gap-16 mb-12">
          <h1 className="text-center">How’s the sky looking today?</h1>
          <SearchBox />
        </section>

        <WeatherBox />
      </main>
    </>
  )
}
export default App
