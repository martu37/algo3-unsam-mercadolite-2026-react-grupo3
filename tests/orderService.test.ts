import axios from 'axios'
import { ordersFixture } from './fixtures/orders'
import { orderService } from '../src/services/orderService'

afterEach(() => {
  vi.restoreAllMocks()
})

test('gets the pending orders without a search', async() => {
  const getMock = vi
  .spyOn(axios, 'get')
  .mockResolvedValueOnce({data: ordersFixture})

  const orders = await orderService.getPending()

  expect(getMock).toHaveBeenCalledWith('http://localhost:9000/pedidos', {params: {searchParam: undefined},})

  expect(orders).toHaveLength(6)
})

test('sends the search to the backend', async () => {
  const getMock = vi.spyOn(axios, 'get').mockResolvedValueOnce({ data: [ordersFixture[0]] })

  const orders = await orderService.getPending('rocio')

  expect(getMock).toHaveBeenCalledWith('http://localhost:9000/pedidos', {
    params: { searchParam: 'rocio' },
  })
  expect(orders[0].customer).toBe('Rocío Benítez')
})

test('gets an order by id', async () => {
  const getMock = vi.spyOn(axios, 'get').mockResolvedValueOnce({ data: ordersFixture[2] })

  const order = await orderService.getById(3)

  expect(getMock).toHaveBeenCalledWith('http://localhost:9000/pedidos/3')
  expect(order.customer).toBe('Florencia Ibáñez')
})

test('fails when the backend does not find the order', async () => {
  vi.spyOn(axios, 'get').mockRejectedValueOnce(new Error('Request failed with status code 404'))

  await expect(orderService.getById(999)).rejects.toThrow('404')
})
