import Button from '@mui/material/Button'
import TableCell from '@mui/material/TableCell'
import TableRow from '@mui/material/TableRow'
import type { Carrier } from '../../../domain/Carrier'
import { CarrierStatusChip } from '../CarrierStatusChip/CarrierStatusChip'
import styles from './CarrierRow.module.css'

type CarrierRowProps = {
  carrier: Carrier
  onDelete: (carrier: Carrier) => void
  onEdit: (carrier: Carrier) => void
}

export function CarrierRow({ carrier, onDelete, onEdit }: CarrierRowProps) {
  return (
    <TableRow hover>
      <TableCell className={styles.name}>{carrier.name}</TableCell>
      <TableCell>{carrier.phone}</TableCell>
      <TableCell>{carrier.coverage}</TableCell>
      <TableCell>
        <CarrierStatusChip carrier={carrier} />
      </TableCell>
      <TableCell align="right">
        <Button
          onClick={() => onEdit(carrier)}
          size="small"
          className={styles.action}
        >
          Editar
        </Button>
        <Button
          color="error"
          size="small"
          className={styles.action}
          onClick={() => onDelete(carrier)}
        >
          Eliminar
        </Button>
      </TableCell>
    </TableRow>
  )
}
