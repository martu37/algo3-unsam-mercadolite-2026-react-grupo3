import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { FormLayout } from '../components/form/FormLayout/FormLayout'
import { ShipmentForm } from '../components/shipments/ShipmentForm/ShipmentForm'
import type { Carrier } from '../domain/Carrier'
import type { Shipment, ShipmentData } from '../domain/Shipment'
import { fromShipment } from '../forms/shipmentForm'
import { carrierService } from '../services/carrierService'
import { shipmentService } from '../services/shipmentService'

export function EditShipment() {
  const navigate = useNavigate()
  const id = Number(useParams().id)
  const [shipment, setShipment] = useState<Shipment | null>(null)
  const [carriers, setCarriers] = useState<Carrier[] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([shipmentService.getById(id), carrierService.getAll()])
      .then(([shipment, carriers]) => {
        setShipment(shipment)
        setCarriers(carriers)
      })
      .catch(() => setError('No se encontró el envío'))
  }, [id])

  const handleSubmit = async (data: ShipmentData) => {
    try {
      await shipmentService.update(id, data)
      navigate('/envios')
    } catch {
      setError('No se pudo guardar el envío')
    }
  }

  return (
    <FormLayout
      title="Editar envío"
      backTo="/envios"
      backLabel="Volver a envíos"
      error={error}
    >
      {shipment && carriers && (
        <ShipmentForm
          initialValues={fromShipment(shipment)}
          carriers={carriers}
          cancelTo="/envios"
          onSubmit={handleSubmit}
        />
      )}
    </FormLayout>
  )
}
