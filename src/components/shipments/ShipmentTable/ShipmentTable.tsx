import type { ReactNode } from 'react'
import type { Carrier } from '../../../domain/Carrier'
import type { Shipment } from '../../../domain/Shipment'
import { DataTable, type DataTableColumn } from '../../ui/DataTable/DataTable'
import { ShipmentRow } from './ShipmentRow'

type ShipmentTableProps = {
  shipments: Shipment[]
  carriers: Carrier[]
  onDeliver: (shipment: Shipment) => void
  onView: (shipment: Shipment) => void
  onEdit: (shipment: Shipment) => void
  footer?: ReactNode
}

const columns: DataTableColumn[] = [
  { id: 'trackingNumber', header: 'N° de seguimiento' },
  { id: 'customer', header: 'Cliente' },
  { id: 'destination', header: 'Destino' },
  { id: 'status', header: 'Estado' },
  { id: 'carrier', header: 'Transportista' },
  { id: 'estimatedDate', header: 'Fecha estimada' },
  { id: 'actions', header: 'Acciones', align: 'right' },
]

export function ShipmentTable({
  shipments,
  carriers,
  onDeliver,
  onView,
  onEdit,
  footer,
}: ShipmentTableProps) {
  return (
    <DataTable
      items={shipments}
      columns={columns}
      emptyMessage="No hay envíos"
      footer={footer}
      renderRow={(shipment) => (
        <ShipmentRow
          shipment={shipment}
          carrierName={
            carriers.find((carrier) => carrier.id === shipment.carrierId)
              ?.name ?? '-'
          }
          onDeliver={onDeliver}
          onView={onView}
          onEdit={onEdit}
        />
      )}
    />
  )
}
