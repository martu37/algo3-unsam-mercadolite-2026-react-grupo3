import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { CarrierForm } from '../components/carriers/CarrierForm/CarrierForm'
import { FormLayout } from '../components/form/FormLayout/FormLayout'
import type { Carrier, CarrierData } from '../domain/Carrier'
import { fromCarrier } from '../forms/carrierForm'
import { carrierService } from '../services/carrierService'
import { errorMessage } from '../utils/errorMessage'

export function EditCarrier() {
  const navigate = useNavigate()
  const id = Number(useParams().id)
  const [carrier, setCarrier] = useState<Carrier | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    carrierService
      .getById(id)
      .then(setCarrier)
      .catch(() => setError('No se encontró el transportista'))
  }, [id])

  const handleSubmit = async (data: CarrierData) => {
    try {
      await carrierService.update(id, data)
      navigate('/transportistas')
    } catch (e) {
      setError(errorMessage(e, 'No se pudo guardar el transportista'))
    }
  }

  return (
    <FormLayout
      title="Editar transportista"
      backTo="/transportistas"
      backLabel="Volver a transportistas"
      error={error}
    >
      {carrier && (
        <CarrierForm
          initialValues={fromCarrier(carrier)}
          onSubmit={handleSubmit}
        />
      )}
    </FormLayout>
  )
}
