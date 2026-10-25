import type { Order } from '../domain/Order'
import { ordersMock } from '../mocks/ordersMock'
import { matchesSearch } from './matchesSearch'

class OrderService {
  async getPending(search = ''): Promise<Order[]> {
    return structuredClone(
      ordersMock.filter((order) => matchesSearch(order, search)),
    )
  }

  async getById(id: number): Promise<Order> {
    const order = ordersMock.find((order) => order.id === id)
    if (!order) throw new Error('No se encontró el pedido')
    return structuredClone(order)
  }
}

export const orderService = new OrderService()
