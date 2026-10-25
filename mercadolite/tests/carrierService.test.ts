import { carrierService } from '../src/services/carrierService'

const newCarrier = {
  name: 'Vía Cargo',
  phone: '011-5555-1234',
  coverage: 'Nacional',
  status: 'Activo' as const,
}

test('only returns the active carriers for the selects', async () => {
  const carriers = await carrierService.getActive()

  expect(carriers.map((carrier) => carrier.name)).not.toContain('Cruz del Sur')
})

test('creates a carrier with a new id', async () => {
  const carrier = await carrierService.create(newCarrier)

  expect(carrier.id).toBe(6)
  expect(await carrierService.getById(6)).toEqual(carrier)
})

test('does not allow two carriers with the same name', async () => {
  await expect(
    carrierService.create({ ...newCarrier, name: 'oca' }),
  ).rejects.toThrow('Ya existe un transportista llamado oca')
})

test('a carrier keeps its own name when it is updated', async () => {
  const carrier = await carrierService.update(2, {
    name: 'OCA',
    phone: '0810-999-6222',
    coverage: 'Nacional y Uruguay',
    status: 'Activo',
  })

  expect(carrier.coverage).toBe('Nacional y Uruguay')
})

test('a carrier with shipments cannot be deleted', async () => {
  await expect(carrierService.delete(1)).rejects.toThrow(
    'No se puede eliminar Andreani porque tiene envíos asignados',
  )
})

test('a carrier without shipments is deleted', async () => {
  await carrierService.delete(5)

  await expect(carrierService.getById(5)).rejects.toThrow(
    'No se encontró el transportista',
  )
})
