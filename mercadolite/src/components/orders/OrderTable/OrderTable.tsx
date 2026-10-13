import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import type { Carrier } from '../../../domain/Carrier'
import type { Order } from '../../../domain/Order'
import { OrderRow } from './OrderRow'

type OrderTableProps = {
  orders?: Order[]
  carriers?: Carrier[]
  onConfirm?: (order: Order, carrierId: number) => void
}

export function OrderTable({
  orders = [],
  carriers = [],
  onConfirm = () => {},
}: OrderTableProps) {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>N° de seguimiento</TableCell>
            <TableCell>Cliente</TableCell>
            <TableCell>Destino</TableCell>
            <TableCell>Producto</TableCell>
            <TableCell>Transportista</TableCell>
            <TableCell>Acciones</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {orders.map((order) => (
            <OrderRow
              key={order.id}
              order={order}
              carriers={carriers}
              onConfirm={onConfirm}
            />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
