import { useTheme } from "../context/ThemeContext"

const Header = () => {
  const { theme, toggleTheme } = useTheme()

  const iconSrc =
    theme === "light" ? "./images/icon-moon.svg" : "./images/icon-sun.svg"

  const logoSrc =
    theme === "light" ? "./images/logo.svg" : "./images/logo-dark.svg"

  return (
    <header className="flex justify-between items-center p-3 bg-neutral-0 dark:bg-neutral-700/50 rounded-lg">
      <img src={logoSrc} alt="Logo" />
      <button
        className="bg-neutral-100 dark:bg-neutral-700/60 hover:bg-neutral-300 p-3 rounded-lg outline-0 focus:ring-2 focus:ring-red-400"
        onClick={toggleTheme}
      >
        <img src={iconSrc} alt="Theme icon" />
      </button>
    </header>
  )
}
export default Header
