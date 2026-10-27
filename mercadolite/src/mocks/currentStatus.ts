import type { Shipment } from '../domain/Shipment'
import { today } from './dates'

export function withCurrentStatus(shipment: Shipment): Shipment {
  if (shipment.status === 'Entregado') return shipment
  const status = shipment.estimatedDate < today() ? 'Demorado' : 'En camino'
  return { ...shipment, status }
}
