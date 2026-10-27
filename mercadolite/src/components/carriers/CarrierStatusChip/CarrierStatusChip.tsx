import type { CarrierStatus } from '../../../domain/Carrier'
import { StatusChip, type StatusTone } from '../../ui/StatusChip/StatusChip'

const STATUS_TONES: Record<CarrierStatus, StatusTone> = {
  Activo: 'success',
  Inactivo: 'neutral',
}

type CarrierStatusChipProps = {
  status: CarrierStatus
}

export function CarrierStatusChip({ status }: CarrierStatusChipProps) {
  return <StatusChip label={status} tone={STATUS_TONES[status]} />
}
