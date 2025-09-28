import Header from "./components/Header"
import List from "./components/List"
import ThemeProvider from "./context/ThemeContext"

function App() {
  // const [data, setData] = useState([])

  return (
    <ThemeProvider>
      <div className="container mx-auto p-3 sm:px-5 sm:py-8 space-y-12 sm:space-y-15">
        <Header />
        <List />
      </div>
    </ThemeProvider>
  )
}

export default App
