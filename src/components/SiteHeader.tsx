import { useState } from 'react'
import type { NavigationItem } from '../data/portfolio'

interface SiteHeaderProps {
  name: string
  role: string
  monogram: string
  navigation: NavigationItem[]
  email: string
}

function SiteHeader({ name, role, monogram, navigation, email }: SiteHeaderProps) {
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
      </nav>

      <a className="header-cta" href={`mailto:${email}`}>
        Let’s talk <span aria-hidden="true">↗</span>
      </a>
    </header>
  )
}

export default SiteHeader