import { today } from '../src/mocks/dates'
import { orderService } from '../src/services/orderService'
import { shipmentService } from '../src/services/shipmentService'

const shipmentData = {
  trackingNumber: 'AR-100260',
  customer: 'Rocío Benítez',
  address: 'Av. Corrientes 5100',
  locality: 'Villa Crespo, CABA',
  product: 'Auriculares inalámbricos',
  carrierId: 1,
  estimatedDate: '2099-01-01',
}

test('returns at most 10 shipments per page', async () => {
  const firstPage = await shipmentService.getPage()
  const secondPage = await shipmentService.getPage({ page: 2 })

  expect(firstPage.content).toHaveLength(10)
  expect(firstPage.totalPages).toBe(2)
  expect(secondPage.content).toHaveLength(4)
})

test('marks as delayed the shipments whose estimated date has passed', async () => {
  const { content } = await shipmentService.getPage({ status: 'Demorado' })

  expect(content.map((shipment) => shipment.trackingNumber)).toEqual([
    'AR-100236',
    'AR-100240',
    'AR-100244',
    'AR-100246',
  ])
})

test('filters by search and status at the same time', async () => {
  const { content } = await shipmentService.getPage({
    search: 'sofia',
    status: 'Entregado',
  })

  expect(content.map((shipment) => shipment.customer)).toEqual(['Sofía Ramírez'])
})

test('delivering a shipment sets today as the delivered date', async () => {
  const shipment = await shipmentService.deliver(1)

  expect(shipment.status).toBe('Entregado')
  expect(shipment.deliveredDate).toBe(today())
})

test('a delivered shipment cannot be delivered again', async () => {
  await expect(shipmentService.deliver(4)).rejects.toThrow(
    'El envío ya fue entregado',
  )
})

test('creating a shipment from an order removes the order from pending', async () => {
  const shipment = await shipmentService.createFromOrder(1, shipmentData)

  expect(shipment.status).toBe('En camino')
  expect(shipment.deliveredDate).toBeNull()
  await expect(orderService.getById(1)).rejects.toThrow()
})

test('moving the estimated date of a delayed shipment puts it back in transit', async () => {
  const shipment = await shipmentService.update(3, shipmentData)

  expect(shipment.customer).toBe('Rocío Benítez')
  expect(shipment.status).toBe('En camino')
})