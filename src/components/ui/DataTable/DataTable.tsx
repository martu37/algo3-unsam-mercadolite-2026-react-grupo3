import { Fragment, type ReactNode } from 'react'
import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import styles from './DataTable.module.css'

export type DataTableColumn = {
  id: string
  header: ReactNode
  align?: 'left' | 'center' | 'right'
}

type DataTableProps<T> = {
  items: T[]
  columns: readonly DataTableColumn[]
  renderRow: (item: T) => ReactNode
  emptyMessage: string
  footer?: ReactNode
}

export function DataTable<T extends { id: number }>({
  items,
  columns,
  renderRow,
  emptyMessage,
  footer,
}: DataTableProps<T>) {
  return (
    <Paper variant="outlined" className={styles.container}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell key={column.id} align={column.align}>
                  {column.header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <Fragment key={item.id}>{renderRow(item)}</Fragment>
            ))}
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={columns.length} className={styles.empty}>
                  {emptyMessage}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {footer}
    </Paper>
  )
}
