import { useEffect, useState } from 'react'

export type ThemePreference = 'system' | 'light' | 'dark'

const storageKey = 'portfolio-theme'

function getSavedTheme(): ThemePreference {
  const savedTheme = window.localStorage.getItem(storageKey)
  return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'system'
}

export function useThemePreference() {
  const [theme, setTheme] = useState<ThemePreference>(getSavedTheme)

  useEffect(() => {
    const systemPreference = window.matchMedia?.('(prefers-color-scheme: dark)')
    const updateThemeColor = () => {
      const isDark = theme === 'dark' || (theme === 'system' && systemPreference?.matches === true)
      const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
      themeColor?.setAttribute('content', isDark ? '#171d19' : '#f2f3ed')
    }

    document.documentElement.dataset.theme = theme
    window.localStorage.setItem(storageKey, theme)
    updateThemeColor()
    systemPreference?.addEventListener('change', updateThemeColor)

    return () => systemPreference?.removeEventListener('change', updateThemeColor)
  }, [theme])

  return { theme, setTheme }
}