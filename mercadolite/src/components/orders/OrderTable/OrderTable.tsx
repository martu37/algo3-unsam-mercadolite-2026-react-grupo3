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
  orders: Order[]
  carriers: Carrier[]
  onConfirm: (order: Order, carrierId: number) => void
}

export function OrderTable({ orders, carriers, onConfirm }: OrderTableProps) {
  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>N° de seguimiento</TableCell>
            <TableCell>Cliente</TableCell>
            <TableCell>Destino</TableCell>
            <TableCell>Producto</TableCell>
            <TableCell>Transportista</TableCell>
            <TableCell align="right">Acciones</TableCell>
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
          {orders.length === 0 && (
            <TableRow>
              <TableCell colSpan={6} align="center">
                No hay pedidos pendientes
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
