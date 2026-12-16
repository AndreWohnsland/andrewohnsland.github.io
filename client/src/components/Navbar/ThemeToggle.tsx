import React, { useContext } from 'react'
import { ThemeContext } from '../../contexts/ThemeContext'
import { FaMoon, FaSun } from 'react-icons/fa'

const ThemeToggle: React.FC = () => {
  const { isLightTheme, setTheme } = useContext(ThemeContext)

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={`Switch to ${isLightTheme ? 'dark' : 'light'} theme`}
      onClick={() => setTheme(!isLightTheme)}
    >
      {isLightTheme ? <FaMoon size={18} /> : <FaSun size={20} />}
    </button>
  )
}

export default ThemeToggle
