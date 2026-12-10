import { createElement } from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { portfolio } from './data/portfolio'

afterEach(() => {
  cleanup()
  localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
  vi.unstubAllGlobals()
})

describe('App', () => {
  it('renders the portfolio landmarks and configured profile', () => {
    render(createElement(App))

    expect(screen.getByRole('banner')).not.toBeNull()
    expect(screen.getByRole('main')).not.toBeNull()
    expect(screen.getByRole('heading', { name: portfolio.name, level: 1 })).not.toBeNull()
    expect(screen.getByRole('heading', { name: portfolio.hero.headline })).not.toBeNull()
    expect(screen.queryByText(/Sintu Tiwari|Agentic Knowledge Assistant|Azure Model Gateway/i)).toBeNull()
  })

  it('renders supplied experience and education details', () => {
    render(createElement(App))

    expect(portfolio.experience.map(({ employer, period }) => [employer, period])).toEqual([
      ['MetLife', '2025 – Present'],
      ['Infosys Limited', '2023 – 2025'],
      ['Tata Consultancy Services', '2021 – 2023'],
    ])
    for (const experience of portfolio.experience) {
      expect(screen.getByText(experience.employer)).not.toBeNull()
      expect(screen.getByText(experience.period)).not.toBeNull()
      for (const project of experience.projects) expect(screen.getByText(project)).not.toBeNull()
    }
    for (const education of portfolio.education) {
      expect(screen.getByText(education.degree)).not.toBeNull()
      expect(screen.getByText(education.institution)).not.toBeNull()
      expect(screen.getByText(education.period)).not.toBeNull()
    }
    expect(portfolio.education[0].degree).toContain('6.86x: Machine Learning with Python')
    expect(portfolio.education[0].period).toBe('Sep 2023 – Dec 2023')
    expect(portfolio.education[1].institution).toContain('Maulana Abul Kalam Azad University of Technology')
    expect(portfolio.education[1].period).toBe('2016 – 2020')
  })

  it('renders the supplied technical skill groups', () => {
    render(createElement(App))

    for (const group of portfolio.skills) {
      expect(screen.getByRole('heading', { name: group.name, level: 3 })).not.toBeNull()
      for (const skill of group.items) expect(screen.getAllByText(skill).length).toBeGreaterThan(0)
    }
  })

  it('connects each primary navigation link to a page section', () => {
    render(createElement(App))

    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' })
    const links = within(navigation).getAllByRole('link')

    expect(links).toHaveLength(portfolio.navigation.length)
    for (const link of links) {
      const href = link.getAttribute('href')
      if (!href) throw new Error('Navigation link must have an href')
      if (href.startsWith('#')) {
        expect(document.getElementById(href.slice(1))).not.toBeNull()
      } else {
        expect(href).toMatch(/^https?:\/\//)
      }
    }
  })

  it('renders the sample projects with descriptive imagery', () => {
    render(createElement(App))

    expect(portfolio.projects.map((project) => project.href)).toEqual([
      'https://github.com/seen2/next-ts-todo',
      'https://github.com/seen2/rn-ts-todo',
      'https://github.com/seen2/Python/tree/master/DataStructure',
    ])
    expect(screen.getByRole('region', { name: 'Selected work' })).not.toBeNull()
    for (const project of portfolio.projects) {
      expect(screen.getByRole('heading', { name: project.title, level: 3 })).not.toBeNull()
      const link = screen.getByRole('link', { name: `View ${project.title} project on GitHub (opens in a new tab)` })
      expect(link.getAttribute('href')).toBe(project.href)
      expect(link.getAttribute('target')).toBe('_blank')
      expect(link.getAttribute('rel')).toContain('noreferrer')
      if (project.image) expect(screen.getByRole('img', { name: project.imageAlt })).not.toBeNull()
    }
  })

  it('opens and closes the mobile navigation accessibly', () => {
    render(createElement(App))

    const openButton = screen.getByRole('button', { name: 'Open navigation menu' })
    expect(openButton.getAttribute('aria-expanded')).toBe('false')

    fireEvent.click(openButton)

    const closeButton = screen.getByRole('button', { name: 'Close navigation menu' })
    expect(closeButton.getAttribute('aria-expanded')).toBe('true')
    fireEvent.click(within(screen.getByRole('navigation', { name: 'Primary navigation' })).getByRole('link', { name: 'About' }))
    expect(screen.getByRole('button', { name: 'Open navigation menu' }).getAttribute('aria-expanded')).toBe('false')
  })

  it('uses the configured contact and social destinations', () => {
    render(createElement(App))

    expect(screen.getByRole('link', { name: portfolio.email }).getAttribute('href')).toBe(`mailto:${portfolio.email}`)
    expect(portfolio.email).toBe('tiwarietc@gmail.com')
    expect(portfolio.socialLinks).toEqual([
      { name: 'GitHub', href: 'https://github.com/seen2' },
      { name: 'LinkedIn', href: 'https://www.linkedin.com/in/lokpati-tiwari' },
    ])
    for (const social of portfolio.socialLinks) {
      const link = screen.getByRole('link', { name: `Visit ${social.name} (opens in a new tab)` })
      expect(link.getAttribute('href')).toBe(social.href)
      expect(link.getAttribute('rel')).toContain('noreferrer')
    }
  })

  it('defaults to system theme and persists manual theme choices', () => {
    const listeners: ((event: MediaQueryListEvent) => void)[] = []
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({
      matches: true,
      addEventListener: (_event: string, listener: (event: MediaQueryListEvent) => void) => listeners.push(listener),
      removeEventListener: vi.fn(),
    }))

    render(createElement(App))

    expect((screen.getByRole('radio', { name: 'System' }) as HTMLInputElement).checked).toBe(true)
    expect(document.documentElement.dataset.theme).toBe('system')

    fireEvent.click(screen.getByRole('radio', { name: 'Light' }))
    expect(localStorage.getItem('portfolio-theme')).toBe('light')
    expect(document.documentElement.dataset.theme).toBe('light')

    fireEvent.click(screen.getByRole('radio', { name: 'Dark' }))
    expect(localStorage.getItem('portfolio-theme')).toBe('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('restores a saved theme preference', () => {
    localStorage.setItem('portfolio-theme', 'dark')

    render(createElement(App))

    expect((screen.getByRole('radio', { name: 'Dark' }) as HTMLInputElement).checked).toBe(true)
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
})
