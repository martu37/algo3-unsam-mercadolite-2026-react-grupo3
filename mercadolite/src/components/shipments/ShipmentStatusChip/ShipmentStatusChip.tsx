import type { ShipmentStatus } from '../../../domain/Shipment'
import { StatusChip, type StatusTone } from '../../ui/StatusChip/StatusChip'

const STATUS_TONES: Record<ShipmentStatus, StatusTone> = {
  'En camino': 'warning',
  Demorado: 'error',
  Entregado: 'success',
}

type ShipmentStatusChipProps = {
  status: ShipmentStatus
}

export function ShipmentStatusChip({ status }: ShipmentStatusChipProps) {
  return <StatusChip label={status} tone={STATUS_TONES[status]} />
}
