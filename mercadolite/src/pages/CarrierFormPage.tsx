import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { CarrierForm } from '../components/carriers/CarrierForm/CarrierForm'
import { FormLayout } from '../components/form/FormLayout/FormLayout'
import type { Carrier, CarrierData } from '../domain/Carrier'
import { EMPTY_CARRIER } from '../forms/carrierForm'
import { carrierService } from '../services/carrierService'
import { errorMessage } from '../utils/errorMessage'
import { fromCarrier } from '../forms/carrierForm'


export function CarrierFormPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = id !== undefined
  const [carrier, setCarrier] = useState<Carrier | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if(!isEdit) return
    carrierService
      .getById(Number(id))
      .then(setCarrier)
      .catch(() => setError('No se encontró el transportista'))
  }, [id, isEdit])

  const handleSubmit = async (data: CarrierData) => {
    try {
      await(isEdit
        ? await carrierService.update(Number(id), data)
        : await carrierService.create(data)
      )
      navigate('/transportistas')
    } catch (e) {
      setError(errorMessage(e, 'No se pudo crear el transportista'))
    }
  }

  return (
    <FormLayout
      title={isEdit ? 'Editar transportista' : 'Nuevo transportista'}
      backTo="/transportistas"
      backLabel="Volver a transportistas"
      error={error}
    >
      {(!isEdit || carrier) && (
      <CarrierForm
        key={id ?? 'nuevo'}
        initialValues={carrier ? fromCarrier(carrier) : EMPTY_CARRIER}
        onSubmit={handleSubmit} />
      )}
    </FormLayout>
  )
}
