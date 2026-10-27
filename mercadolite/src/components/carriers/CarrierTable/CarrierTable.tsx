import Button from '@mui/material/Button'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import { Link } from 'react-router'
import type { Carrier } from '../../../domain/Carrier'
import { CarrierStatusChip } from '../CarrierStatusChip/CarrierStatusChip'
import styles from './CarrierTable.module.css'

type CarrierTableProps = {
  carriers: Carrier[]
  onDelete: (carrier: Carrier) => void
}

export function CarrierTable({ carriers, onDelete }: CarrierTableProps) {
  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Nombre</TableCell>
            <TableCell>Teléfono</TableCell>
            <TableCell>Cobertura</TableCell>
            <TableCell>Estado</TableCell>
            <TableCell align="right">Acciones</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {carriers.map((carrier) => (
            <TableRow key={carrier.id} hover>
              <TableCell className={styles.name}>{carrier.name}</TableCell>
              <TableCell>{carrier.phone}</TableCell>
              <TableCell>{carrier.coverage}</TableCell>
              <TableCell>
                <CarrierStatusChip status={carrier.status} />
              </TableCell>
              <TableCell align="right">
                <Button
                  component={Link}
                  to={`/transportistas/${carrier.id}/editar`}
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
          ))}
          {carriers.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} align="center">
                No hay transportistas
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
