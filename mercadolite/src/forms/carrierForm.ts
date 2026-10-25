import type { Carrier, CarrierData, CarrierStatus } from '../domain/Carrier'
import type { FormErrors } from '../hooks/useForm'
import { isBlank } from '../utils/validations'

export type CarrierFormValues = {
  name: string
  phone: string
  coverage: string
  status: string
}

const PHONE_FORMAT = /^\d{3,4}-\d{3,4}-\d{4}$/

export const EMPTY_CARRIER: CarrierFormValues = {
  name: '',
  phone: '',
  coverage: '',
  status: 'Activo',
}

export const fromCarrier = (carrier: Carrier): CarrierFormValues => ({
  name: carrier.name,
  phone: carrier.phone,
  coverage: carrier.coverage,
  status: carrier.status,
})

export const toCarrierData = (values: CarrierFormValues): CarrierData => ({
  name: values.name.trim(),
  phone: values.phone.trim(),
  coverage: values.coverage.trim(),
  status: values.status as CarrierStatus,
})

export function validateCarrier(
  values: CarrierFormValues,
): FormErrors<CarrierFormValues> {
  const errors: FormErrors<CarrierFormValues> = {}

  if (isBlank(values.name)) errors.name = 'Ingresá el nombre'
  if (isBlank(values.phone)) {
    errors.phone = 'Ingresá el teléfono'
  } else if (!PHONE_FORMAT.test(values.phone.trim())) {
    errors.phone = 'Usá el formato 0810-000-0000'
  }
  if (isBlank(values.coverage)) errors.coverage = 'Ingresá la cobertura'
  if (!values.status) errors.status = 'Elegí un estado'

  return errors
}
