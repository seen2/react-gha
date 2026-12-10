import { createElement } from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'
import { portfolio } from './data/portfolio'

afterEach(cleanup)

describe('App', () => {
  it('renders the portfolio landmarks and configured profile', () => {
    render(createElement(App))

    expect(screen.getByRole('banner')).not.toBeNull()
    expect(screen.getByRole('main')).not.toBeNull()
    expect(screen.getByRole('heading', { name: portfolio.name, level: 1 })).not.toBeNull()
    expect(screen.getByRole('heading', { name: portfolio.hero.headline })).not.toBeNull()
  })

  it('shows the requested engineering specialties', () => {
    render(createElement(App))

    expect(screen.getByRole('heading', { name: 'Engineering mathematics', level: 3 })).not.toBeNull()
    expect(screen.getByRole('heading', { name: 'AI / ML', level: 3 })).not.toBeNull()
    expect(screen.getByText('AI agent orchestration')).not.toBeNull()
    expect(screen.getByText('Azure cloud infrastructure')).not.toBeNull()
    expect(screen.getByText('Sintu Tiwari / Software Engineer')).not.toBeNull()
  })

  it('connects each primary navigation link to a page section', () => {
    render(createElement(App))

    const navigation = screen.getByRole('navigation', { name: 'Primary navigation' })
    const links = within(navigation).getAllByRole('link')

    expect(links).toHaveLength(portfolio.navigation.length)
    for (const link of links) {
      const href = link.getAttribute('href')
      expect(href).toMatch(/^#/)
      if (href) {
        expect(document.getElementById(href.slice(1))).not.toBeNull()
      }
    }
  })

  it('renders the sample projects with descriptive imagery', () => {
    render(createElement(App))

    expect(screen.getByRole('region', { name: 'Selected work' })).not.toBeNull()
    for (const project of portfolio.projects) {
      expect(screen.getByRole('heading', { name: project.title, level: 3 })).not.toBeNull()
      expect(screen.getByRole('img', { name: project.imageAlt })).not.toBeNull()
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
    for (const social of portfolio.socialLinks) {
      const link = screen.getByRole('link', { name: `Visit ${social.name} (opens in a new tab)` })
      expect(link.getAttribute('href')).toBe(social.href)
      expect(link.getAttribute('rel')).toContain('noreferrer')
    }
  })
})
