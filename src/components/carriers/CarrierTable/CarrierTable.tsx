import type { Carrier } from '../../../domain/Carrier'
import { DataTable, type DataTableColumn } from '../../ui/DataTable/DataTable'
import { CarrierRow } from './CarrierRow'

type CarrierTableProps = {
  carriers: Carrier[]
  onDelete: (carrier: Carrier) => void
  onEdit: (carrier: Carrier) => void
}

const columns: DataTableColumn[] = [
  { id: 'name', header: 'Nombre' },
  { id: 'phone', header: 'Teléfono' },
  { id: 'coverage', header: 'Cobertura' },
  { id: 'status', header: 'Estado' },
  { id: 'actions', header: 'Acciones', align: 'right' },
]

export function CarrierTable({
  carriers,
  onDelete,
  onEdit,
}: CarrierTableProps) {
  return (
    <DataTable
      items={carriers}
      columns={columns}
      emptyMessage="No hay transportistas"
      renderRow={(carrier) => (
        <CarrierRow carrier={carrier} onDelete={onDelete} onEdit={onEdit} />
      )}
    />
  )
}
