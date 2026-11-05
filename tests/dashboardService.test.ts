import { dashboardService } from '../src/services/dashboardService'
import axios from 'axios'

const summary = {
    counters: {
      pendingOrders: 0,
      inTransit: 2,
      deliveredToday: 1,
      delayed: 1
    },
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
  const getMock = vi.spyOn(axios, 'get').mockResolvedValueOnce({data: summary})

  const result = await dashboardService.getSummary()

  expect(getMock).toHaveBeenCalledWith('http://localhost:9000/dashboard')
  expect(result).toEqual(summary)
})

test('propagates the error when the request fails', async() => {
  vi.spyOn(axios, 'get').mockRejectedValueOnce(new Error('Network Error'))

  await expect(dashboardService.getSummary()).rejects.toThrow('Network Error')
})

  
