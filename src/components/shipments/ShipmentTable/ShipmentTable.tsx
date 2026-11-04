import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import type { Carrier } from '../../../domain/Carrier'
import type { Shipment } from '../../../domain/Shipment'
import { ShipmentRow } from './ShipmentRow'

type ShipmentTableProps = {
  shipments: Shipment[]
  carriers: Carrier[]
  onDeliver: (shipment: Shipment) => void
}

export function ShipmentTable({
  shipments,
  carriers,
  onDeliver,
}: ShipmentTableProps) {
  const carrierName = (id: number) =>
    carriers.find((carrier) => carrier.id === id)?.name ?? '-'

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>N° de seguimiento</TableCell>
            <TableCell>Cliente</TableCell>
            <TableCell>Destino</TableCell>
            <TableCell>Estado</TableCell>
            <TableCell>Transportista</TableCell>
            <TableCell>Fecha estimada</TableCell>
            <TableCell align="right">Acciones</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {shipments.map((shipment) => (
            <ShipmentRow
              key={shipment.id}
              shipment={shipment}
              carrierName={carrierName(shipment.carrierId)}
              onDeliver={onDeliver}
            />
          ))}
          {shipments.length === 0 && (
            <TableRow>
              <TableCell colSpan={7} align="center">
                No hay envíos
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
