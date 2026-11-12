import { useState } from 'react'
import { useOnInit } from '../hooks/useOnInit'
import { getErrorMessage } from '../utils/errorHandling'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import { Link, useParams } from 'react-router'
import { ShipmentStatusChip } from '../components/shipments/ShipmentStatusChip/ShipmentStatusChip'
import { BackLink } from '../components/ui/BackLink/BackLink'
import { PageTitle } from '../components/ui/PageTitle/PageTitle'
import { SectionCard } from '../components/ui/SectionCard/SectionCard'
import type { Carrier } from '../domain/Carrier'
import type { Shipment } from '../domain/Shipment'
import { carrierService } from '../services/carrierService'
import { shipmentService } from '../services/shipmentService'
import { formatDate } from '../utils/dates'
import styles from './ShipmentDetail.module.css'

export function ShipmentDetail() {
  const id = Number(useParams().id)
  const [shipment, setShipment] = useState<Shipment | null>(null)
  const [carriers, setCarriers] = useState<Carrier[]>([])
  const [error, setError] = useState('')

    useOnInit(async () => {
      try {
        const [shipment, carriers] = await Promise.all([
          shipmentService.getById(id),
          carrierService.getAll(),
        ])
        setShipment(shipment)
        setCarriers(carriers)
      } catch (e) {
        setError(getErrorMessage(e))
      }
    })

  const carrierName = (carrierId: number) =>
    carriers.find((carrier) => carrier.id === carrierId)?.name ?? '-'

  return (
    <div className={styles.container}>
      <BackLink to="/envios">Volver a envíos</BackLink>
      <PageTitle
        actions={
          shipment && (
            <Button
              component={Link}
              to={`/envios/${shipment.id}/editar`}
              variant="contained"
            >
              Editar
            </Button>
          )
        }
      >
        {shipment ? `Envío ${shipment.trackingNumber}` : 'Envío'}
      </PageTitle>

      {error && <Alert severity="error">{error}</Alert>}

      {shipment && (
        <SectionCard>
          <dl className={styles.details}>
            <dt>Estado</dt>
            <dd>
              <ShipmentStatusChip status={shipment.status} />
            </dd>
            <dt>Cliente</dt>
            <dd>{shipment.customer}</dd>
            <dt>Dirección</dt>
            <dd>{shipment.address}</dd>
            <dt>Localidad</dt>
            <dd>{shipment.locality}</dd>
            <dt>Producto</dt>
            <dd>{shipment.product}</dd>
            <dt>Transportista</dt>
            <dd>{carrierName(shipment.carrierId)}</dd>
            <dt>Fecha estimada de entrega</dt>
            <dd>{formatDate(shipment.estimatedDate)}</dd>
            <dt>Fecha efectiva de entrega</dt>
            <dd>
              {shipment.deliveredDate
                ? formatDate(shipment.deliveredDate)
                : 'Sin entregar'}
            </dd>
          </dl>
        </SectionCard>
      )}
    </div>
  )
}
