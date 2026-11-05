import axios from 'axios'
import type { Page } from '../domain/Page'
import type { Shipment, ShipmentData, ShipmentStatus } from '../domain/Shipment'
import { withCurrentStatus } from '../mocks/currentStatus'
import { today } from '../mocks/dates'
import { ordersMock } from '../mocks/ordersMock'
import { shipmentsMock } from '../mocks/shipmentsMock'
import { matchesSearch } from './matchesSearch'
import { REST_SERVER_URL } from './constants'

export const PAGE_SIZE = 10

export type ShipmentFilters = {
  page?: number
  search?: string
  status?: ShipmentStatus
}

type ShipmentDTO = {
  id: number
  trackingNumber: string
  client: string
  destination: string
  address: string
  product: string
  carrierId: number
  status: ShipmentStatus
  arrivalDate: string
  deliveredDate: string | null
}

const STATUS_VALUES: Record<ShipmentStatus, string> = {
  'En camino': 'IN_TRANSIT',
  Demorado: 'DELAYED',
  Entregado: 'DELIVERED',
}

const toShipment = (dto: ShipmentDTO): Shipment => ({
  id: dto.id,
  trackingNumber: dto.trackingNumber,
  customer: dto.client,
  address: dto.address,
  locality: dto.destination,
  product: dto.product,
  carrierId: dto.carrierId,
  status: dto.status,
  estimatedDate: dto.arrivalDate,
  deliveredDate: dto.deliveredDate,
})

const toBody = (data: ShipmentData) => ({
  client: data.customer,
  destination: data.locality,
  address: data.address,
  product: data.product,
  carrierId: data.carrierId,
  arrivalDate: data.estimatedDate,
})

class ShipmentService {
  async getPage({
    page = 1,
    search = '',
    status,
  }: ShipmentFilters = {}): Promise<Page<Shipment>> {
    const {data} = await.axios.get<Page<ShipmentDTO>>(`${REST_SERVER_URL}/envios`, {
      params: {
        page,
        search: search || undefined,
        status: status ? STATUS_VALUES[status] :
        undefined,
      },
    })
    return { ...data, items: data.items.map(toShipment)}
  }

  async getById(id: number): Promise<Shipment> {
    const { data } = await axios.get<ShipmentDTO>(`${REST_SERVER_URL}/envios/${id}`)
    return toShipment(data)
  }

  async createFromOrder(
    orderId: number,
    data: ShipmentData,
  ): Promise<Shipment> {
      const { data: created } = await axios.post<ShipmentDTO>(`${REST_SERVER_URL}/envios`, toBody(data))
      // TO DO
      //removePendingOrder(orderId)
      return toShipment(created)

  }

  async update(id: number, data: ShipmentData): Promise<Shipment> {
    const { data: updated } = await axios.put<ShipmentDTO>(`${REST_SERVER_URL}/envios/${id}`, toBody(data))
    return toShipment(updated)
  }

  async deliver(id: number): Promise<Shipment> {
    const { data } = await axios.patch<ShipmentDTO>(`${REST_SERVER_URL}/envios/${id}/entrega`)
    return toShipment(data)
  }
}

export const shipmentService = new ShipmentService()
