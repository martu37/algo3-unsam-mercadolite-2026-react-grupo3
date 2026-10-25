import Chip from '@mui/material/Chip'
import type { ShipmentStatus } from '../../../domain/Shipment'
import styles from './StatusChip.module.css'

const STATUS_CLASSES: Record<ShipmentStatus, string> = {
  'En camino': styles.inTransit,
  Demorado: styles.delayed,
  Entregado: styles.delivered,
}

type StatusChipProps = {
  status: ShipmentStatus
}

export function StatusChip({ status }: StatusChipProps) {
  return (
    <Chip
      label={status}
      size="small"
      className={`${styles.chip} ${STATUS_CLASSES[status]}`}
    />
  )
}
