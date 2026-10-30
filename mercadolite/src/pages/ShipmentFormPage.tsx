import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router'
import { FormLayout } from '../components/form/FormLayout/FormLayout'
import { ShipmentForm } from '../components/shipments/ShipmentForm/ShipmentForm'
import type { Carrier } from '../domain/Carrier'
import type { Shipment, ShipmentData } from '../domain/Shipment'
import { fromOrder, fromShipment } from '../forms/shipmentForm'
import { carrierService } from '../services/carrierService'
import { shipmentService } from '../services/shipmentService'
import type { Order } from '../domain/Order'
import { errorMessage } from '../utils/errorMessage'
import { Alert } from '@mui/material'

type NewShipmentState = { order: Order; carrierId: number } | null

export function ShipmentFormPage() {
  const navigate = useNavigate()
  const id = useParams().id
  const isEdit = id !== undefined
  const [shipment, setShipment] = useState<Shipment | null>(null)
  const [carriers, setCarriers] = useState<Carrier[] | null>(null)
  const [error, setError] = useState('')
  const state = useLocation().state as NewShipmentState


  useEffect(() => {
    Promise.all([
      carrierService.getAll(),
      isEdit ? shipmentService.getById(Number(id)) : null 
    ])
      .then(([carriers, shipment]) => {
        setCarriers(carriers)
        setShipment(shipment)
      })
      .catch(() => setError('No se pudieron cargar los datos del envío'))
  }, [id, isEdit])

  const initialValues = isEdit 
    ? shipment && fromShipment(shipment)
    : state && fromOrder(state.order, state.carrierId)
    
  const backTo = isEdit ? '/envios' : '/pendientes'

  const handleSubmit = async (data: ShipmentData) => {
    try {
      if(isEdit){
        await shipmentService.update(Number(id), data)
      }else if(state){
        await shipmentService.createFromOrder(state.order.id, data)
      }
        navigate('/envios')
    } catch (e){
      setError(
        errorMessage(
          e,
          isEdit ? 'No se pudo guardar el envío' : 'No se pudo crear el envío', 
        ),
      )
    }
  }

  return (
      <FormLayout
        title="Nuevo envío"
        backTo="/pendientes"
        backLabel="Volver a pendientes"
        error={error}
      >
        {!isEdit && !state && (
          <Alert severity="info">
            Elegí un pedido desde Pendientes para crear un envío.
          </Alert>
        )}
        {initialValues && carriers && (
          <ShipmentForm
            key={id ?? 'nuevo'}
            initialValues={initialValues}
            carriers={carriers}
            cancelTo={backTo}
            onSubmit={handleSubmit}
          />
        )}
      </FormLayout>
  )
}
