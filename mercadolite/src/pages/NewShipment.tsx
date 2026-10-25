import { useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'
import { useLocation, useNavigate } from 'react-router'
import { FormLayout } from '../components/form/FormLayout/FormLayout'
import { ShipmentForm } from '../components/shipments/ShipmentForm/ShipmentForm'
import type { Carrier } from '../domain/Carrier'
import type { Order } from '../domain/Order'
import type { ShipmentData } from '../domain/Shipment'
import { fromOrder } from '../forms/shipmentForm'
import { carrierService } from '../services/carrierService'
import { shipmentService } from '../services/shipmentService'

type NewShipmentState = { order: Order; carrierId: number } | null

export function NewShipment() {
  const navigate = useNavigate()
  const state = useLocation().state as NewShipmentState
  const [carriers, setCarriers] = useState<Carrier[] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    carrierService
      .getAll()
      .then(setCarriers)
      .catch(() => setError('No se pudieron cargar los transportistas'))
  }, [])

  const handleSubmit = async (data: ShipmentData) => {
    if (!state) return
    try {
      await shipmentService.createFromOrder(state.order.id, data)
      navigate('/envios')
    } catch {
      setError('No se pudo crear el envío')
    }
  }

  return (
    <FormLayout
      title="Nuevo envío"
      backTo="/pendientes"
      backLabel="Volver a pendientes"
      error={error}
    >
      {!state && (
        <Alert severity="info">
          Elegí un pedido desde Pendientes para crear un envío.
        </Alert>
      )}
      {state && carriers && (
        <ShipmentForm
          initialValues={fromOrder(state.order, state.carrierId)}
          carriers={carriers}
          cancelTo="/pendientes"
          onSubmit={handleSubmit}
        />
      )}
    </FormLayout>
  )
}
