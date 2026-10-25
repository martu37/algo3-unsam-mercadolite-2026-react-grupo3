import type { Page } from '../domain/Page'
import type { Shipment, ShipmentData, ShipmentStatus } from '../domain/Shipment'
import { withCurrentStatus } from '../mocks/currentStatus'
import { today } from '../mocks/dates'
import { ordersMock } from '../mocks/ordersMock'
import { shipmentsMock } from '../mocks/shipmentsMock'
import { matchesSearch } from './matchesSearch'

export const PAGE_SIZE = 10

export type ShipmentFilters = {
  page?: number
  search?: string
  status?: ShipmentStatus
}

class ShipmentService {
  async getPage({
    page = 1,
    search = '',
    status,
  }: ShipmentFilters = {}): Promise<Page<Shipment>> {
    const filtered = shipmentsMock
      .map(withCurrentStatus)
      .filter((shipment) => matchesSearch(shipment, search))
      .filter((shipment) => !status || shipment.status === status)
    const start = (page - 1) * PAGE_SIZE

    return structuredClone({
      items: filtered.slice(start, start + PAGE_SIZE),
      page,
      totalPages: Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)),
    })
  }

  async getById(id: number): Promise<Shipment> {
    return structuredClone(withCurrentStatus(this.find(id)))
  }

  async createFromOrder(
    orderId: number,
    data: ShipmentData,
  ): Promise<Shipment> {
    const orderIndex = ordersMock.findIndex((order) => order.id === orderId)
    if (orderIndex === -1) throw new Error('No se encontró el pedido')

    const nextId =
      Math.max(0, ...shipmentsMock.map((shipment) => shipment.id)) + 1
    const shipment: Shipment = {
      ...data,
      id: nextId,
      status: 'En camino',
      deliveredDate: null,
    }
    shipmentsMock.push(shipment)
    ordersMock.splice(orderIndex, 1)
    return structuredClone(withCurrentStatus(shipment))
  }

  async update(id: number, data: ShipmentData): Promise<Shipment> {
    const shipment = Object.assign(this.find(id), data)
    return structuredClone(withCurrentStatus(shipment))
  }

  async deliver(id: number): Promise<Shipment> {
    const shipment = this.find(id)
    if (shipment.status === 'Entregado') {
      throw new Error('El envío ya fue entregado')
    }
    shipment.status = 'Entregado'
    shipment.deliveredDate = today()
    return structuredClone(shipment)
  }

  private find(id: number): Shipment {
    const shipment = shipmentsMock.find((shipment) => shipment.id === id)
    if (!shipment) throw new Error('No se encontró el envío')
    return shipment
  }
}

export const shipmentService = new ShipmentService()
