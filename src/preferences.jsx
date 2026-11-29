import { createContext, useContext, useLayoutEffect, useState } from 'react'
import arabic from './ar.json'

const Preferences = createContext(null)

function saved(key) {
  try { return localStorage.getItem('blade-' + key) } catch { return null }
}

export function PreferencesProvider({ children }) {
  const [language, setLanguage] = useState(() => saved('language') === 'ar' ? 'ar' : 'en')
  const [theme, setTheme] = useState(() => saved('theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))

  useLayoutEffect(() => {
    const root = document.documentElement
    root.lang = language
    root.dir = language === 'ar' ? 'rtl' : 'ltr'
    root.dataset.theme = theme
    try {
      localStorage.setItem('blade-language', language)
      localStorage.setItem('blade-theme', theme)
    } catch { /* Preferences still apply for this visit. */ }
  }, [language, theme])

  const t = value => language === 'ar' ? arabic[value] ?? value : value
  return <Preferences.Provider value={{ language, setLanguage, theme, setTheme, t }}>
    {children}
  </Preferences.Provider>
}

export function usePreferences() {
  return useContext(Preferences)
}
