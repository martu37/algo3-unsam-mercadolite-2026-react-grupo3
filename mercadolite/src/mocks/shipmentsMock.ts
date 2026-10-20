import type { Shipment } from '../domain/Shipment'

export const shipmentsMock: Shipment[] = []

export function addShipment(data: Omit<Shipment, 'id'>) {
  shipmentsMock.push({ ...data, id: shipmentsMock.length + 1 })
}