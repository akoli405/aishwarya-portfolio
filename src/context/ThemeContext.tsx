import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

type Theme = 'dark' | 'light'
type ThemeContextValue = { theme: Theme; toggleTheme: () => void }

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('portfolio-theme')
    return saved === 'light' ? 'light' : 'dark'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme((current) => current === 'dark' ? 'light' : 'dark')

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside ThemeProvider')
  return context
}



//*******************************************************************//
// Comment above code and uncomment below to apply system based theme //
//*******************************************************************//



// import {
//   createContext,
//   useContext,
//   useEffect,
//   useState,
//   type ReactNode,
// } from 'react'

// type Theme = 'dark' | 'light'

// type ThemeContextValue = {
//   theme: Theme
//   toggleTheme: () => void
// }

// const THEME_STORAGE_KEY = 'portfolio-theme-preference'

// const getSystemTheme = (): Theme => {
//   return window.matchMedia('(prefers-color-scheme: dark)').matches
//     ? 'dark'
//     : 'light'
// }

// const getInitialTheme = (): Theme => {
//   const saved = localStorage.getItem(THEME_STORAGE_KEY)

//   if (saved === 'light' || saved === 'dark') {
//     return saved
//   }

//   return getSystemTheme()
// }

// const ThemeContext = createContext<ThemeContextValue | null>(null)

// export function ThemeProvider({ children }: { children: ReactNode }) {
//   const [theme, setTheme] = useState<Theme>(getInitialTheme)

//   const [hasManualPreference, setHasManualPreference] = useState(
//     () => {
//       const saved = localStorage.getItem(THEME_STORAGE_KEY)
//       return saved === 'light' || saved === 'dark'
//     }
//   )

//   useEffect(() => {
//     document.documentElement.dataset.theme = theme
//   }, [theme]

//   useEffect(() => {
//     if (hasManualPreference) return

//     const mediaQuery = window.matchMedia(
//       '(prefers-color-scheme: dark)'
//     )

//     const handleSystemThemeChange = (
//       event: MediaQueryListEvent
//     ) => {
//       setTheme(event.matches ? 'dark' : 'light')
//     }

//     mediaQuery.addEventListener('change', handleSystemThemeChange)

//     return () => {
//       mediaQuery.removeEventListener(
//         'change',
//         handleSystemThemeChange
//       )
//     }
//   }, [hasManualPreference])

//   const toggleTheme = () => {
//     const nextTheme = theme === 'dark' ? 'light' : 'dark'

//     localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
//     setHasManualPreference(true)
//     setTheme(nextTheme)
//   }

//   return (
//     <ThemeContext.Provider value={{ theme, toggleTheme }}>
//       {children}
//     </ThemeContext.Provider>
//   )
// }

// export function useTheme() {
//   const context = useContext(ThemeContext)

//   if (!context) {
//     throw new Error('useTheme must be used inside ThemeProvider')
//   }

//   return context
// }
