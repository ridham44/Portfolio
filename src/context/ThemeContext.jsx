import { useState, useEffect } from 'react'
import { ThemeContext } from './ThemeContextBase'

// index.html sets data-theme before first paint (saved choice, else the device setting).
const initialTheme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const setTheme = (next) => {
    setThemeState(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
