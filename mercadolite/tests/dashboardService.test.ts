import { dashboardService } from '../src/services/dashboardService'

const summary = {
    pendingOrders: 0,
    inTransit: 2,
    deliveredToday: 1,
    delayed: 1,
    delayedShipments: [
      { trackingNumber: 'AR-100236', customer: 'Diego Sosa', city: 'Córdoba, Córdoba', daysDelayed: 3 },
    ],
    upcomingDeliveries: [
      { trackingNumber: 'AR-100235', customer: 'Lucía Fernández', city: 'Rosario, Santa Fe', estimatedDate: '2026-11-04' },
    ],
  }

const respondWith = (body: unknown, status = 200) => 
  vi
    .spyOn(globalThis, 'fetch')
    .mockResolvedValue(new Response(JSON.stringify(body), {status}))
  
afterEach(()=> {
  vi.restoreAllMocks()
})

test('gets the summary from the dashboard endpoint', async() => {
  const fetchMock = respondWith(summary)

  const result = await dashboardService.getSummary()

  expect(fetchMock.mock.lastCall![0]).toBe('http://localhost:9000/dashboard')
  expect(result).toEqual(summary)
})

test('fails with the message sent by the server', async() => {
  respondWith({ message: 'Error interno'}, 500)

  await expect(dashboardService.getSummary()).rejects.toThrow('Error interno')
})

  
