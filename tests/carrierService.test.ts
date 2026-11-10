import axios from 'axios'
import { Carrier } from '../src/domain/Carrier'
import { carrierService } from '../src/services/carrierService'

const andreaniJSON = {
  id: 1,
  name: 'Andreani',
  phone: '0810-122-1112',
  coverage: 'Nacional',
  status: 'ACTIVE',
  statusDescription: 'Activo',
}

const cruzDelSurJSON = {
  id: 5,
  name: 'Cruz del Sur',
  phone: '0810-222-2789',
  coverage: 'Patagonia',
  status: 'INACTIVE',
  statusDescription: 'Inactivo',
}

afterEach(() => {
  vi.restoreAllMocks()
})

test('gets the carriers as Carrier objects', async () => {
  const getMock = vi
    .spyOn(axios, 'get')
    .mockResolvedValueOnce({ data: [andreaniJSON, cruzDelSurJSON] })

  const carriers = await carrierService.getAll()

  expect(getMock).toHaveBeenCalledWith('http://localhost:9000/transportistas')
  expect(carriers[1]).toBeInstanceOf(Carrier)
  expect(carriers[1].statusDescription).toBe('Inactivo')
})

test('only returns the active carriers for the selects', async () => {
  vi.spyOn(axios, 'get').mockResolvedValueOnce({
    data: [andreaniJSON, cruzDelSurJSON],
  })

  const carriers = await carrierService.getActive()

  expect(carriers.map((carrier) => carrier.name)).toEqual(['Andreani'])
})

test('gets a carrier by its id', async () => {
  const getMock = vi
    .spyOn(axios, 'get')
    .mockResolvedValueOnce({ data: cruzDelSurJSON })

  const carrier = await carrierService.getById(5)

  expect(getMock).toHaveBeenCalledWith('http://localhost:9000/transportistas/5')
  expect(carrier).toBeInstanceOf(Carrier)
  expect(carrier.name).toBe('Cruz del Sur')
})

test('creates a carrier sending its JSON', async () => {
  const newCarrier = Carrier.fromJson({ ...andreaniJSON, id: 0, name: 'Vía Cargo' })
  const postMock = vi.spyOn(axios, 'post').mockResolvedValueOnce({
    data: { ...newCarrier.toJSON(), id: 6 },
  })

  const carrier = await carrierService.create(newCarrier)

  expect(postMock).toHaveBeenCalledWith(
    'http://localhost:9000/transportistas',
    newCarrier.toJSON(),
  )
  expect(carrier.id).toBe(6)
})

test('updates a carrier using its id', async () => {
  const carrier = Carrier.fromJson(cruzDelSurJSON)
  const putMock = vi.spyOn(axios, 'put').mockResolvedValueOnce({
    data: { ...cruzDelSurJSON, status: 'ACTIVE', statusDescription: 'Activo' },
  })

  const updated = await carrierService.update(carrier)

  expect(putMock).toHaveBeenCalledWith(
    'http://localhost:9000/transportistas/5',
    carrier.toJSON(),
  )
  expect(updated.isActive()).toBe(true)
})

test('deletes a carrier by its id', async () => {
  const deleteMock = vi
    .spyOn(axios, 'delete')
    .mockResolvedValueOnce({ data: { message: 'ok' } })

  await carrierService.delete(5)

  expect(deleteMock).toHaveBeenCalledWith('http://localhost:9000/transportistas/5')
})