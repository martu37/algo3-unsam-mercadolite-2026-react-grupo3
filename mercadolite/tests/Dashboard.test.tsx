import { render, screen } from '@testing-library/react'
import { dashboardService } from '../src/services/dashboardService'
import { Dashboard } from '../src/pages/Dashboard'

afterEach(() => {
  vi.restoreAllMocks()
})

test('shows the KPIs returned by the service', async () => {
  render(<Dashboard />)

  expect(await screen.findByText('En camino')).toBeTruthy()
  expect(screen.getByText('42')).toBeTruthy()
})

test('shows at most 4 delayed shipments', async () => {
  render(<Dashboard />)

  expect(await screen.findByText('AR-100236 - Diego Sosa')).toBeTruthy()
  expect(screen.queryByText('AR-100246 - Sofía Ramírez')).toBeNull()
})

test('shows an error when the service fails', async () => {
  vi.spyOn(dashboardService, 'getSummary').mockRejectedValue(new Error())

  render(<Dashboard />)

  expect(await screen.findByText('No se pudo cargar el resumen')).toBeTruthy()
})
