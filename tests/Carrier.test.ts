import { Carrier } from '../src/domain/Carrier'
import { getFieldError } from '../src/domain/ValidationError'

const validCarrier = () =>
  Carrier.fromJson({
    id: 1,
    name: 'Andreani',
    phone: '0810-122-1112',
    coverage: 'Nacional',
    status: 'ACTIVE',
    statusDescription: 'Activo',
  })

test('a valid carrier has no errors', () => {
  expect(validCarrier().validate()).toEqual([])
})

test('name, phone and coverage are required', () => {
  expect(new Carrier().validate()).toEqual([
    { field: 'name', message: 'Ingresá el nombre' },
    { field: 'phone', message: 'Ingresá el teléfono' },
    { field: 'coverage', message: 'Ingresá la cobertura' },
  ])
})

test.each([
  '0810-122-1112',
  '011-4000-1000',
  '08101221112',
  '11 5555-5555',
  '+54 9 (11) 5555-5555',
])('accepts the phone %s', (phone) => {
  const carrier = validCarrier()
  carrier.phone = phone
  expect(getFieldError(carrier.validate(), 'phone')).toBeUndefined()
})

test.each(['0810-ABC-1112', '12-34', '54+11-5555-5555', '0'.repeat(21)])(
  'rejects the phone %s',
  (phone) => {
    const carrier = validCarrier()
    carrier.phone = phone
    expect(getFieldError(carrier.validate(), 'phone')).toBe('Ingresá un teléfono válido')
  },
)

test('isActive depends on the status', () => {
  const carrier = validCarrier()
  expect(carrier.isActive()).toBe(true)
  carrier.status = 'INACTIVE'
  expect(carrier.isActive()).toBe(false)
})