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

const respondWith = (body: unknown, status = 200) =>
  vi
    .spyOn(globalThis, 'fetch')
    .mockResolvedValue(new Response(JSON.stringify(body), { status }))

const lastRequest = (fetchMock: ReturnType<typeof respondWith>) => {
  const [url, init] = fetchMock.mock.lastCall!
  return { url, method: init?.method ?? 'GET', body: init?.body }
}

afterEach(() => {
  vi.restoreAllMocks()
})

test('gets the carriers with their status description', async () => {
  const fetchMock = respondWith([andreaniDTO, cruzDelSurDTO])

  const carriers = await carrierService.getAll()

  expect(lastRequest(fetchMock).url).toBe(
    'http://localhost:9000/transportistas',
  )
  expect(carriers[1]).toEqual({
    id: 5,
    name: 'Cruz del Sur',
    phone: '0810-222-2789',
    coverage: 'Patagonia',
    status: 'Inactivo',
  })
})

test('only returns the active carriers for the selects', async () => {
  respondWith([andreaniDTO, cruzDelSurDTO])

  const carriers = await carrierService.getActive()

  expect(carriers.map((carrier) => carrier.name)).toEqual(['Andreani'])
})

test('creates a carrier sending the status value', async () => {
  const fetchMock = respondWith(
    { ...andreaniDTO, ...newCarrier, id: 6, status: 'ACTIVE' },
    201,
  )

  const carrier = await carrierService.create(newCarrier)

  const request = lastRequest(fetchMock)
  expect(request.method).toBe('POST')
  expect(JSON.parse(String(request.body))).toEqual({
    ...newCarrier,
    status: 'ACTIVE',
  })
  expect(carrier.id).toBe(6)
})

test('updates a carrier by its id', async () => {
  const fetchMock = respondWith({
    ...cruzDelSurDTO,
    status: 'ACTIVE',
    statusDescription: 'Activo',
  })

  const carrier = await carrierService.update(5, {
    name: 'Cruz del Sur',
    phone: '0810-222-2789',
    coverage: 'Patagonia',
    status: 'Activo',
  })

  const request = lastRequest(fetchMock)
  expect(request.url).toBe('http://localhost:9000/transportistas/5')
  expect(request.method).toBe('PUT')
  expect(carrier.status).toBe('Activo')
})

test('deletes a carrier by its id', async () => {
  const fetchMock = respondWith({ message: 'ok' })

  await carrierService.delete(5)

  const request = lastRequest(fetchMock)
  expect(request.url).toBe('http://localhost:9000/transportistas/5')
  expect(request.method).toBe('DELETE')
})

test('shows the message of the server when the request fails', async () => {
  respondWith(
    { status: 400, message: 'Ya existe un transportista con el nombre OCA' },
    400,
  )

  await expect(
    carrierService.create({ ...newCarrier, name: 'oca' }),
  ).rejects.toThrow('Ya existe un transportista con el nombre OCA')
})

test('shows a clear error when the server is down', async () => {
  vi.spyOn(globalThis, 'fetch').mockRejectedValue(
    new TypeError('Failed to fetch'),
  )

  await expect(carrierService.getAll()).rejects.toThrow(
    'No se pudo conectar con el servidor',
  )
})
