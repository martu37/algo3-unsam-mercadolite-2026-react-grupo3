import axios from 'axios'
import { carrierService } from '../src/services/carrierService'

const andreaniDTO = {
  id: 1,
  name: 'Andreani',
  phone: '0810-122-1112',
  coverage: 'Nacional',
  status: 'ACTIVE',
  statusDescription: 'Activo',
}

const cruzDelSurDTO = {
  id: 5,
  name: 'Cruz del Sur',
  phone: '0810-222-2789',
  coverage: 'Patagonia',
  status: 'INACTIVE',
  statusDescription: 'Inactivo',
}

const newCarrier = {
  name: 'Vía Cargo',
  phone: '011-5555-1234',
  coverage: 'Nacional',
  status: 'Activo' as const,
}

afterEach(() => {
  vi.restoreAllMocks()
})

test('gets the carriers with their status description', async () => {
  const getMock = vi
    .spyOn(axios, 'get')
    .mockResolvedValueOnce({ data: [andreaniDTO, cruzDelSurDTO] })

  const carriers = await carrierService.getAll()

  expect(getMock).toHaveBeenCalledWith('http://localhost:9000/transportistas')
  expect(carriers[1]).toEqual({
    id: 5,
    name: 'Cruz del Sur',
    phone: '0810-222-2789',
    coverage: 'Patagonia',
    status: 'Inactivo',
  })
})

test('only returns the active carriers for the selects', async () => {
  vi.spyOn(axios, 'get').mockResolvedValueOnce({
    data: [andreaniDTO, cruzDelSurDTO],
  })

  const carriers = await carrierService.getActive()

  expect(carriers.map((carrier) => carrier.name)).toEqual(['Andreani'])
})

test('gets a carrier by its id', async () => {
  const getMock = vi
    .spyOn(axios, 'get')
    .mockResolvedValueOnce({ data: cruzDelSurDTO })

  const carrier = await carrierService.getById(5)

  expect(getMock).toHaveBeenCalledWith(
    'http://localhost:9000/transportistas/5',
  )
  expect(carrier.name).toBe('Cruz del Sur')
})

test('creates a carrier sending the status value', async () => {
  const postMock = vi.spyOn(axios, 'post').mockResolvedValueOnce({
    data: { ...andreaniDTO, ...newCarrier, id: 6, status: 'ACTIVE' },
  })

  const carrier = await carrierService.create(newCarrier)

  expect(postMock).toHaveBeenCalledWith(
    'http://localhost:9000/transportistas',
    { ...newCarrier, status: 'ACTIVE' },
  )
  expect(carrier.id).toBe(6)
})

test('updates a carrier by its id', async () => {
  const putMock = vi.spyOn(axios, 'put').mockResolvedValueOnce({
    data: { ...cruzDelSurDTO, status: 'ACTIVE', statusDescription: 'Activo' },
  })

  const carrier = await carrierService.update(5, {
    name: 'Cruz del Sur',
    phone: '0810-222-2789',
    coverage: 'Patagonia',
    status: 'Activo',
  })

  expect(putMock).toHaveBeenCalledWith(
    'http://localhost:9000/transportistas/5',
    expect.objectContaining({ status: 'ACTIVE' }),
  )
  expect(carrier.status).toBe('Activo')
})

test('deletes a carrier by its id', async () => {
  const deleteMock = vi
    .spyOn(axios, 'delete')
    .mockResolvedValueOnce({ data: { message: 'ok' } })

  await carrierService.delete(5)

  expect(deleteMock).toHaveBeenCalledWith(
    'http://localhost:9000/transportistas/5',
  )
})
