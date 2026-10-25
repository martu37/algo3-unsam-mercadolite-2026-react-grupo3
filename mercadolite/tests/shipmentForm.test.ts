import { daysFromToday } from '../src/mocks/dates'
import {
  validateShipment,
  type ShipmentFormValues,
} from '../src/forms/shipmentForm'

const validValues: ShipmentFormValues = {
  trackingNumber: 'AR-100262',
  customer: 'Florencia Ibáñez',
  address: 'Av. Centenario 1250',
  locality: 'San Isidro, Bs. As.',
  product: 'Zapatillas running',
  carrierId: '1',
  estimatedDate: daysFromToday(3),
}

test('valid values have no errors', () => {
  expect(validateShipment(validValues)).toEqual({})
})

test('every field is required', () => {
  const errors = validateShipment({
    trackingNumber: '',
    customer: ' ',
    address: '',
    locality: '',
    product: '',
    carrierId: '',
    estimatedDate: '',
  })

  expect(Object.keys(errors)).toHaveLength(7)
  expect(errors.customer).toBe('Ingresá el cliente')
})

test('the tracking number must follow the AR-000000 format', () => {
  const errors = validateShipment({ ...validValues, trackingNumber: '100262' })

  expect(errors.trackingNumber).toBe('Usá el formato AR-000000')
})

test('a new estimated date must be in the future', () => {
  const errors = validateShipment({
    ...validValues,
    estimatedDate: daysFromToday(0),
  })

  expect(errors.estimatedDate).toBe('Elegí una fecha futura')
})

test('a past date is accepted when it was not changed', () => {
  const pastDate = daysFromToday(-3)

  const errors = validateShipment(
    { ...validValues, estimatedDate: pastDate },
    pastDate,
  )

  expect(errors).toEqual({})
})
