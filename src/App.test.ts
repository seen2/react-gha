import { createElement } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'

afterEach(cleanup)

describe('App', () => {
  it('renders the application', () => {
    render(createElement(App))

    expect(document.body.childElementCount).toBeGreaterThan(0)
  })

  it('renders accessible content', () => {
    render(createElement(App))

    expect(screen.queryByRole('navigation', { name: 'Primary navigation' })).not.toBeNull()
    expect(screen.queryByRole('link', { name: 'Hire me' })).not.toBeNull()
  })
})
