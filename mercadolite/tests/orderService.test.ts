import { orderService } from '../src/services/orderService'

test('returns every pending order when there is no search', async () => {
  expect(await orderService.getPending()).toHaveLength(6)
})

test('filters by customer ignoring case and accents', async () => {
  const orders = await orderService.getPending('rocio')

  expect(orders.map((order) => order.customer)).toEqual(['Rocío Benítez'])
})

test('filters by tracking number', async () => {
  const orders = await orderService.getPending('100263')

  expect(orders.map((order) => order.customer)).toEqual(['Gonzalo Ríos'])
})

test('fails when the order does not exist', async () => {
  await expect(orderService.getById(999)).rejects.toThrow(
    'No se encontró el pedido',
  )
})
