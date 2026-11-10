import axios from 'axios'
import type { Order } from '../domain/Order'
import { REST_SERVER_URL } from './constants'

class OrderService {
  async getPending(search = ''): Promise<Order[]> {
    const { data } = await axios.get<Order[]>(`${REST_SERVER_URL}/pedidos`, {
      params: { searchParam: search || undefined },
    })
    return data
  }

  async getById(id: number): Promise<Order> {
    const { data } = await axios.get<Order>(`${REST_SERVER_URL}/pedidos/${id}`)
    return data
  }
}

export const orderService = new OrderService()
