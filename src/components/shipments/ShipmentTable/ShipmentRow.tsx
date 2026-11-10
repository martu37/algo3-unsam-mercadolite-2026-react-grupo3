import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import TableCell from '@mui/material/TableCell'
import TableRow from '@mui/material/TableRow'
import { Link } from 'react-router'
import type { Shipment } from '../../../domain/Shipment'
import { formatDate } from '../../../utils/dates'
import { ShipmentStatusChip } from '../ShipmentStatusChip/ShipmentStatusChip'
import styles from './ShipmentRow.module.css'

type ShipmentRowProps = {
  shipment: Shipment
  carrierName: string
  onDeliver: (shipment: Shipment) => void
}

export function ShipmentRow({
  shipment,
  carrierName,
  onDeliver,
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
            component={Link}
            to={`/envios/${shipment.id}`}
            size="small"
            className={styles.link}
          >
            Ver
          </Button>
          <Button
            component={Link}
            to={`/envios/${shipment.id}/editar`}
            size="small"
            className={styles.link}
          >
            Editar
          </Button>
        </Box>
        {shipment.status !== 'Entregado' && (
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
