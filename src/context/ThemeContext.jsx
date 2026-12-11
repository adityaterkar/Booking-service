import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)

export const THEMES = [
  { id: 'petrol', name: 'Petrol', desc: 'Original — teal & terracotta' },
  { id: 'dune',   name: 'Dune',   desc: 'Warm sand & desert sunset' },
  { id: 'dusk',   name: 'Dusk',   desc: 'Moody violet evening' },
  { id: 'ocean',  name: 'Ocean',  desc: 'Deep teal & coral' },
]

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'petrol'
    return localStorage.getItem('transitpro-theme') || 'petrol'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('transitpro-theme', theme)
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)