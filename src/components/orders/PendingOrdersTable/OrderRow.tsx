import { useState } from 'react'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import TableCell from '@mui/material/TableCell'
import TableRow from '@mui/material/TableRow'
import type { Carrier } from '../../../domain/Carrier'
import type { Order } from '../../../domain/Order'

type OrderRowProps = {
  order: Order
  carriers: Carrier[]
  onConfirm: (order: Order, carrierId: number) => void
}

export function OrderRow({ order, carriers, onConfirm }: OrderRowProps) {
  const [carrierId, setCarrierId] = useState<number | ''>('')

  return (
    <TableRow hover>
      <TableCell>{order.trackingNumber}</TableCell>
      <TableCell>{order.customer}</TableCell>
      <TableCell>{order.destination}</TableCell>
      <TableCell>{order.product}</TableCell>
      <TableCell>
        <Select<number | ''>
          size="small"
          displayEmpty
          value={carrierId}
          onChange={(event) => setCarrierId(event.target.value)}
          inputProps={{
            'aria-label': `Transportista para ${order.trackingNumber}`,
          }}
        >
          <MenuItem value="">Sin asignar</MenuItem>
          {carriers.map((carrier) => (
            <MenuItem key={carrier.id} value={carrier.id}>
              {carrier.name}
            </MenuItem>
          ))}
        </Select>
      </TableCell>
      <TableCell align="right">
        <Button
          variant="contained"
          disabled={carrierId === ''}
          onClick={() => carrierId !== '' && onConfirm(order, carrierId)}
        >
          Confirmar
        </Button>
      </TableCell>
    </TableRow>
  )
}
