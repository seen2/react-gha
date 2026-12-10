import { useState } from 'react'
import type { NavigationItem } from '../data/portfolio'
import type { ThemePreference } from '../hooks/useThemePreference'

interface SiteHeaderProps {
  name: string
  role: string
  monogram: string
  navigation: NavigationItem[]
  email: string
  theme: ThemePreference
  onThemeChange: (theme: ThemePreference) => void
}

const themeOptions: { value: ThemePreference; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
]

function SiteHeader({ name, role, monogram, navigation, email, theme, onThemeChange }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <a className="site-brand" href="#home" aria-label={`${name}, home`}>
        <span className="site-brand-mark" aria-hidden="true">{monogram}</span>
        <span className="site-brand-name">{name}</span>
        <span className="site-brand-note">{role}</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        <span className="menu-toggle-lines" aria-hidden="true"><span /><span /></span>
      </button>

      <nav
        className={`site-navigation${menuOpen ? ' is-open' : ''}`}
        id="primary-navigation"
        aria-label="Primary navigation"
      >
        {navigation.map((item) => (
          <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <fieldset className="theme-control">
          <legend className="visually-hidden">Color theme</legend>
          {themeOptions.map((option) => (
            <label className="theme-option" key={option.value}>
              <input
                type="radio"
                name="theme"
                value={option.value}
                checked={theme === option.value}
                onChange={() => onThemeChange(option.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </fieldset>
      </nav>

      <a className="header-cta" href={`mailto:${email}`}>
        Let’s talk <span aria-hidden="true">↗</span>
      </a>
    </header>
  )
}

export default SiteHeader