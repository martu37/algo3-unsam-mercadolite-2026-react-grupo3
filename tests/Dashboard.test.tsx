import { render, screen } from '@testing-library/react'
import type { DashboardSummary } from '../src/domain/DashboardSummary'
import { dashboardService } from '../src/services/dashboardService'
import { Dashboard } from '../src/pages/Dashboard'

const delayedShipment = (trackingNumber: string, daysDelayed: number) => ({
  trackingNumber,
  customer: 'Diego Sosa',
  city: 'Córdoba, Córdoba',
  daysDelayed,
})

const summary: DashboardSummary = {
  counters:{
    pendingOrders: 18,
    inTransit: 42,
    deliveredToday: 27,
    delayed: 5
  },
  delayedShipments: [
    delayedShipment('AR-100236', 5),
    delayedShipment('AR-100240', 4),
    delayedShipment('AR-100251', 3),
    delayedShipment('AR-100248', 2),
    delayedShipment('AR-100244', 1),
  ],
  upcomingDeliveries: [
    {
      trackingNumber: 'AR-100235',
      customer: 'Lucía Fernández',
      city: 'Rosario, Santa Fe',
      estimatedDate: '2026-07-07',
    },
  ],
}

afterEach(() => {
  vi.restoreAllMocks()
})

test('shows the KPIs returned by the service', async () => {
  vi.spyOn(dashboardService, 'getSummary').mockResolvedValue(summary)

  render(<Dashboard />)

  expect(await screen.findByText('Pendientes de envío')).toBeTruthy()
  expect(screen.getByText('18')).toBeTruthy()
  expect(screen.getByText('42')).toBeTruthy()
})

test('shows at most 4 delayed shipments', async () => {
  vi.spyOn(dashboardService, 'getSummary').mockResolvedValue(summary)

  render(<Dashboard />)

  expect(await screen.findByText('AR-100236')).toBeTruthy()
  expect(screen.getByText('5 días')).toBeTruthy()
  expect(screen.queryByText('AR-100244')).toBeNull()
})

test('shows the upcoming deliveries with customer, city and day', async () => {
  vi.spyOn(dashboardService, 'getSummary').mockResolvedValue(summary)

  render(<Dashboard />)

  expect(await screen.findByText('AR-100235')).toBeTruthy()
  expect(screen.getByText('Lucía Fernández · Rosario, Santa Fe')).toBeTruthy()
  expect(screen.getByText('07/07')).toBeTruthy()
})

test('shows an error when the service fails', async () => {
  vi.spyOn(dashboardService, 'getSummary').mockRejectedValue(new Error())

  render(<Dashboard />)

  expect(await screen.findByText('No se pudo cargar el resumen')).toBeTruthy()
})
