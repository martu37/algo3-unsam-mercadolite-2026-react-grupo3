import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { CarrierForm, type CarrierField } from '../components/carriers/CarrierForm/CarrierForm'
import { FormLayout } from '../components/form/FormLayout/FormLayout'
import { Carrier } from '../domain/Carrier'
import type { Status } from '../domain/Status'
import type { ValidationError } from '../domain/ValidationError'
import { useOnInit } from '../hooks/useOnInit'
import { carrierService } from '../services/carrierService'
import { getErrorMesagge } from '../utils/errorHandling'

export function CarrierFormPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = id !== undefined
  const [carrier, setCarrier] = useState(new Carrier())
  const [statuses, setStatuses] = useState<Status[]>([])
  const [errors, setErrors] = useState<ValidationError[]>([])
  const [error, setError] = useState('')

  useOnInit(async () => {
    try {
      setStatuses(await carrierService.getStatuses())
      if (!isEdit) return
      setCarrier(await carrierService.getById(Number(id)))
    } catch (e) {
      setError(getErrorMesagge(e))
    }
  })

  const handleChange = (field: CarrierField, value: string) => {
    carrier[field] = value
    setCarrier(Object.assign(new Carrier(), carrier))
  }

  const handleSubmit = async () => {
    const validationErrors = carrier.validate()
    setErrors(validationErrors)
    if (validationErrors.length > 0) return

    try {
      if (isEdit) {
        await carrierService.update(carrier)
      } else {
        await carrierService.create(carrier)
      }
      navigate('/transportistas')
    } catch (e) {
      setError(getErrorMesagge(e))
    }
  }

  return (
    <FormLayout
      title={isEdit ? 'Editar transportista' : 'Nuevo transportista'}
      backTo="/transportistas"
      backLabel="Volver a transportistas"
      error={error}
    >
      <CarrierForm
        carrier={carrier}
        statuses={statuses}
        errors={errors}
        cancelTo="/transportistas"
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </FormLayout>
  )
}