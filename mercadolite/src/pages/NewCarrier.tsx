import { useState } from 'react'
import { useNavigate } from 'react-router'
import { CarrierForm } from '../components/carriers/CarrierForm/CarrierForm'
import { FormLayout } from '../components/form/FormLayout/FormLayout'
import type { CarrierData } from '../domain/Carrier'
import { EMPTY_CARRIER } from '../forms/carrierForm'
import { carrierService } from '../services/carrierService'
import { errorMessage } from '../utils/errorMessage'

export function NewCarrier() {
  const navigate = useNavigate()
  const [error, setError] = useState('')

  const handleSubmit = async (data: CarrierData) => {
    try {
      await carrierService.create(data)
      navigate('/transportistas')
    } catch (e) {
      setError(errorMessage(e, 'No se pudo crear el transportista'))
    }
  }

  return (
    <FormLayout
      title="Nuevo transportista"
      backTo="/transportistas"
      backLabel="Volver a transportistas"
      error={error}
    >
      <CarrierForm initialValues={EMPTY_CARRIER} onSubmit={handleSubmit} />
    </FormLayout>
  )
}
