import { dashboardService } from '../src/services/dashboardService'

test('counts pending orders and shipments by status', async () => {
  const summary = await dashboardService.getSummary()

  expect(summary.pendingOrders).toBe(6)
  expect(summary.inTransit).toBe(6)
  expect(summary.deliveredToday).toBe(1)
  expect(summary.delayed).toBe(4)
})

test('sorts delayed shipments from the most delayed', async () => {
  const { delayedShipments } = await dashboardService.getSummary()

  expect(delayedShipments.map((shipment) => shipment.daysDelayed)).toEqual([
    5, 3, 1, 1,
  ])
})

test('sorts upcoming deliveries from the closest date', async () => {
  const { upcomingDeliveries } = await dashboardService.getSummary()
  const dates = upcomingDeliveries.map((delivery) => delivery.estimatedDate)

  expect(dates).toEqual([...dates].sort())
})
