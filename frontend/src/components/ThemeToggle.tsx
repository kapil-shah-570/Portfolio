'use client'

import { useSyncExternalStore } from 'react'

type Theme = 'dark' | 'light'

const STORAGE_KEY = 'portfolio-theme'
const THEME_CHANGE_EVENT = 'portfolio-theme-change'

function isTheme(value: string | undefined | null): value is Theme {
  return value === 'dark' || value === 'light'
}

function readSavedTheme(): Theme | null {
  try {
    const savedTheme = window.localStorage.getItem(STORAGE_KEY)
    return isTheme(savedTheme) ? savedTheme : null
  } catch {
    return null
  }
}

function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function getThemeSnapshot(): Theme | null {
  const rootTheme = document.documentElement.dataset.theme
  if (isTheme(rootTheme)) return rootTheme
  return readSavedTheme() ?? systemTheme()
}

function subscribe(onChange: () => void) {
  const mediaQuery = window.matchMedia('(prefers-color-scheme: light)')
  const handleStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return
    document.documentElement.dataset.theme = readSavedTheme() ?? systemTheme()
    onChange()
  }
  const handleSystemTheme = (event: MediaQueryListEvent) => {
    if (readSavedTheme()) return
    document.documentElement.dataset.theme = event.matches ? 'light' : 'dark'
    onChange()
  }

  window.addEventListener('storage', handleStorage)
  window.addEventListener(THEME_CHANGE_EVENT, onChange)
  mediaQuery.addEventListener('change', handleSystemTheme)

  return () => {
    window.removeEventListener('storage', handleStorage)
    window.removeEventListener(THEME_CHANGE_EVENT, onChange)
    mediaQuery.removeEventListener('change', handleSystemTheme)
  }
}

function getServerSnapshot(): null {
  return null
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getThemeSnapshot, getServerSnapshot)

  function toggleTheme() {
    const nextTheme = getThemeSnapshot() === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = nextTheme
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme)
    } catch {
      // The selected theme still applies for this page session.
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT))
  }

  const nextTheme = theme === 'light' ? 'dark' : 'light'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={theme ? `Switch to ${nextTheme} theme` : 'Toggle color theme'}
      title={theme ? `Switch to ${nextTheme} theme` : 'Toggle color theme'}
    >
      {theme === null ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 3.5v17" />
        </svg>
      ) : theme === 'light' ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="3.7" />
          <path d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M2.5 12h2m15 0h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
        </svg>
      )}
      <span>{theme === null ? 'Theme' : theme === 'dark' ? 'Light' : 'Dark'}</span>
    </button>
  )
}
