import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import App from '../src/App'

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )

test('shows the dashboard at the root path', () => {
  renderAt('/')
  expect(
    screen.getByRole('heading', { level: 1, name: 'Resumen' }),
  ).toBeTruthy()
})

test('shows the carriers page at /transportistas', () => {
  renderAt('/transportistas')
  expect(
    screen.getByRole('heading', { level: 1, name: 'Transportistas' }),
  ).toBeTruthy()
})

test('clicking a sidebar section navigates to it and marks it as active', async () => {
  renderAt('/')
  const link = screen.getByRole('link', { name: 'Envíos' })

  await userEvent.click(link)

  expect(screen.getByRole('heading', { level: 1, name: 'Envíos' })).toBeTruthy()
  expect(link.getAttribute('aria-current')).toBe('page')
  expect(
    screen
      .getByRole('link', { name: 'Dashboard' })
      .getAttribute('aria-current'),
  ).toBeNull()
})
