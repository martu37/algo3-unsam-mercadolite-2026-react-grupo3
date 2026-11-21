import axios from 'axios'
import type { Page } from '../domain/Page'
import { Shipment, type ShipmentJSON, type ShipmentStatus } from '../domain/Shipment'
import { REST_SERVER_URL } from './constants'
import { Status, type StatusJSON } from '../domain/Status'

export const PAGE_SIZE = 10

export type ShipmentFilters = {
  page?: number
  search?: string
  status?: ShipmentStatus
}

const STATUS_VALUES: Record<ShipmentStatus, string> = {
  'En camino': 'IN_TRANSIT',
  Demorado: 'DELAYED',
  Entregado: 'DELIVERED',
}

class ShipmentService {
  async getPage({
    page = 1,
    search = '',
    status,
  }: ShipmentFilters = {}): Promise<Page<Shipment>> {
    const {data} = await axios.get<Page<ShipmentJSON>>(`${REST_SERVER_URL}/envios`, {
      params: {
        page,
        size: PAGE_SIZE,
        searchParam: search || undefined,
        status: status ? STATUS_VALUES[status] :
        undefined,
      },
    })
    return { ...data, content: data.content.map(Shipment.fromJSON)}
  }

  async getById(id: number): Promise<Shipment> {
    const { data } = await axios.get<ShipmentJSON>(`${REST_SERVER_URL}/envios/${id}`)
    return Shipment.fromJSON(data)
  }

  async getStatuses(): Promise<Status[]> {
    const {data} = await axios.get<StatusJSON[]>(`${REST_SERVER_URL}/envios/estados`)
    return data.map((status) => Status.fromJson(status))
  }

  async createFromOrder(
    orderId: number,
    shipment: Shipment,
  ): Promise<Shipment> {
      const { data: created } = await axios.post<ShipmentJSON>(`${REST_SERVER_URL}/envios`, { ...shipment.toJSON(), orderId })
      return Shipment.fromJSON(created)

  }

  async update(shipment: Shipment): Promise<Shipment> {
    const { data } = await axios.put<ShipmentJSON>(`${REST_SERVER_URL}/envios/${shipment.id}`, shipment.toJSON())
    return Shipment.fromJSON(data)
  }

  async deliver(id: number): Promise<Shipment> {
    const { data } = await axios.patch<ShipmentJSON>(`${REST_SERVER_URL}/envios/${id}/entrega`)
    return Shipment.fromJSON(data)
  }
}

export const shipmentService = new ShipmentService()
  