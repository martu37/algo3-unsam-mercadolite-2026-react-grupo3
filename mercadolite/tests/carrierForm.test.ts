import { EMPTY_CARRIER, validateCarrier } from '../src/forms/carrierForm'

const validValues = {
  name: 'Andreani',
  phone: '0810-122-1112',
  coverage: 'Nacional',
  status: 'Activo',
}

test('valid values have no errors', () => {
  expect(validateCarrier(validValues)).toEqual({})
})

test('name, phone and coverage are required', () => {
  const errors = validateCarrier(EMPTY_CARRIER)

  expect(errors).toEqual({
    name: 'Ingresá el nombre',
    phone: 'Ingresá el teléfono',
    coverage: 'Ingresá la cobertura',
  })
})

test.each(['0810-122-1112', '011-4000-1000', '0800-267-7287'])(
  'accepts the phone %s',
  (phone) => {
    expect(validateCarrier({ ...validValues, phone }).phone).toBeUndefined()
  },
)

test.each(['08101221112', '0810-ABC-1112', '12-34'])(
  'rejects the phone %s',
  (phone) => {
    expect(validateCarrier({ ...validValues, phone }).phone).toBe(
      'Usá el formato 0810-000-0000',
    )
  },
)
