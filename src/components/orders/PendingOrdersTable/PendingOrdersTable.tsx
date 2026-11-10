import type { Carrier } from '../../../domain/Carrier'
import type { Order } from '../../../domain/Order'
import { DataTable, type DataTableColumn } from '../../ui/DataTable/DataTable'
import { OrderRow } from './OrderRow'

type PendingOrdersTableProps = {
  orders: Order[]
  carriers: Carrier[]
  onConfirm: (order: Order, carrierId: number) => void
}

const columns: DataTableColumn[] = [
  { id: 'trackingNumber', header: 'N° de seguimiento' },
  { id: 'customer', header: 'Cliente' },
  { id: 'destination', header: 'Destino' },
  { id: 'product', header: 'Producto' },
  { id: 'carrier', header: 'Transportista' },
  { id: 'actions', header: 'Acciones', align: 'right' },
]

export function PendingOrdersTable({
  orders,
  carriers,
  onConfirm,
}: PendingOrdersTableProps) {
  return (
    <DataTable
      items={orders}
      columns={columns}
      emptyMessage="No hay pedidos pendientes"
      renderRow={(order) => (
        <OrderRow order={order} carriers={carriers} onConfirm={onConfirm} />
      )}
    />
  )
}
