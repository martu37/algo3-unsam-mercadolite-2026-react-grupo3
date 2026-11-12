import { useState } from 'react'
import { useOnInit } from '../hooks/useOnInit'
import { useLocation, useNavigate, useParams } from 'react-router'
import { FormLayout } from '../components/form/FormLayout/FormLayout'
import { ShipmentForm, type ShipmentField} from '../components/shipments/ShipmentForm/ShipmentForm'
import type { Carrier } from '../domain/Carrier'
import { Shipment } from '../domain/Shipment'
import { carrierService } from '../services/carrierService'
import { shipmentService } from '../services/shipmentService'
import type { Order } from '../domain/Order'
import { getErrorMessage } from '../utils/errorHandling'
import { Alert } from '@mui/material'
import type { ValidationError } from '../domain/ValidationError'

type NewShipmentState = { order: Order; carrierId: number } | null

export function ShipmentFormPage() {
  const navigate = useNavigate()
  const id = useParams().id
  const isEdit = id !== undefined
  const [shipment, setShipment] = useState<Shipment | null>(null)
  const [carriers, setCarriers] = useState<Carrier[] | null>(null)
  const [error, setError] = useState('')
  const state = useLocation().state as NewShipmentState
  const [errors, setErrors] = useState<ValidationError[]>([])
  const [originalDate, setOriginalDate] = useState('')


  useOnInit(async () => {
    try {
      setCarriers(await carrierService.getAll())
      if (isEdit) {
        const loaded = await shipmentService.getById(Number(id))
        setShipment(loaded)
        setOriginalDate(loaded.estimatedDate)
      } else if (state) {
        setShipment(Shipment.fromOrder(state.order, state.carrierId))
      }
    } catch (e) {
      setError(getErrorMessage(e))
    }
  })
  

  const backTo = isEdit ? '/envios' : '/pendientes'

  const handleChange = (field: ShipmentField, value: string | number) => {
    setShipment(Object.assign(new Shipment(), shipment, { [field]: value }))
  }

  const handleSubmit = async () => {
    setError('')
    if (!shipment) return
    const validationErrors = shipment.validate(originalDate)
    setErrors(validationErrors)
    if (validationErrors.length > 0) return

    try {
      if (isEdit) {
        await shipmentService.update(shipment)
      } else if (state) {
        await shipmentService.createFromOrder(state.order.id, shipment)
      }
      navigate('/envios')
    } catch (e) {
      setError(getErrorMessage(e))
    }
  }

  return (
      <FormLayout
        title={isEdit ? 'Editar envío' : 'Nuevo envío'}
        backTo={backTo}
        backLabel={isEdit ? 'Volver a envíos' : 'Volver a pendientes'}
        error={error}
      >
        {!isEdit && !state && (
          <Alert severity="info">
            Elegí un pedido desde Pendientes para crear un envío.
          </Alert>
        )}
        {shipment && carriers && (
          <ShipmentForm
            shipment={shipment}
            carriers={carriers}
            errors={errors}
            cancelTo={backTo}
            onChange={handleChange}
            onSubmit={handleSubmit}
          />
        )}
      </FormLayout>
  )
}
