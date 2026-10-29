import TableRow from '@mui/material/TableRow'
import type { ReactNode } from 'react'

type DataRowProps = {
  children: ReactNode
}

export function DataRow({ children }: DataRowProps) {
  return (
    <TableRow hover>
      {children}
    </TableRow>
  )
}