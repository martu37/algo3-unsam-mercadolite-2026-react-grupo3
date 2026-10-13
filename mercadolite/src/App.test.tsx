import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import App from './App'

const renderEn = (ruta: string) =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <App />
    </MemoryRouter>,
  )

test('en la raíz se muestra el dashboard', () => {
  renderEn('/')
  expect(screen.getByRole('heading', { level: 1, name: 'Resumen' })).toBeTruthy()
})

test('en /transportistas se muestra la vista de transportistas', () => {
  renderEn('/transportistas')
  expect(
    screen.getByRole('heading', { level: 1, name: 'Transportistas' }),
  ).toBeTruthy()
})

test('al clickear una sección del sidebar se navega y queda marcada como activa', async () => {
  renderEn('/')
  const link = screen.getByRole('link', { name: 'Envíos' })

  await userEvent.click(link)

  expect(screen.getByRole('heading', { level: 1, name: 'Envíos' })).toBeTruthy()
  expect(link.getAttribute('aria-current')).toBe('page')
  expect(
    screen.getByRole('link', { name: 'Dashboard' }).getAttribute('aria-current'),
  ).toBeNull()
})
