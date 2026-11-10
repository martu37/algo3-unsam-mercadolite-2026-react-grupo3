import { Shipment } from '../src/domain/Shipment'

test.each([
  ['En camino', false],
  ['Demorado', false],
  ['Entregado', true],
] as const)('isDelivered for status %s is %s', (status, expected) => {
  const shipment = new Shipment()
  shipment.status = status

  expect(shipment.isDelivered()).toBe(expected)
})
