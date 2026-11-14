import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import TableCell from '@mui/material/TableCell'
import TableRow from '@mui/material/TableRow'
import type { Shipment } from '../../../domain/Shipment'
import { formatDate } from '../../../utils/dates'
import { ShipmentStatusChip } from '../ShipmentStatusChip/ShipmentStatusChip'
import styles from './ShipmentRow.module.css'

type ShipmentRowProps = {
  shipment: Shipment
  carrierName: string
  onDeliver: (shipment: Shipment) => void
  onView: (shipment: Shipment) => void
  onEdit: (shipment: Shipment) => void
}

export function ShipmentRow({
  shipment,
  carrierName,
  onDeliver,
  onView,
  onEdit,
}: ShipmentRowProps) {
  return (
    <TableRow hover>
      <TableCell className={styles.trackingNumber}>
        {shipment.trackingNumber}
      </TableCell>
      <TableCell>{shipment.customer}</TableCell>
      <TableCell>{shipment.locality}</TableCell>
      <TableCell>
        <ShipmentStatusChip status={shipment.status} />
      </TableCell>
      <TableCell>{carrierName}</TableCell>
      <TableCell>{formatDate(shipment.estimatedDate)}</TableCell>
      <TableCell align="right">
        <Box className={styles.links}>
          <Button
            onClick={() => onView(shipment)}
            size="small"
            className={styles.link}
          >
            Ver
          </Button>
          <Button
            onClick={() => onEdit(shipment)}
            size="small"
            className={styles.link}
          >
            Editar
          </Button>
        </Box>
        {!shipment.isDelivered() && (
          <Button
            variant="contained"
            size="small"
            onClick={() => onDeliver(shipment)}
          >
            Entregar
          </Button>
        )}
      </TableCell>
    </TableRow>
  )
}
