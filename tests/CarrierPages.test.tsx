import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { Carrier } from '../src/domain/Carrier'
import { Status } from '../src/domain/Status'
import { carriersMock } from '../src/mocks/carriersMock'
import { Carriers } from '../src/pages/Carriers'
import { CarrierFormPage } from '../src/pages/CarrierFormPage'
import { carrierService } from '../src/services/carrierService'

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="transportistas" element={<Carriers />} />
        <Route path="transportistas/nuevo" element={<CarrierFormPage />} />
        <Route path="transportistas/:id/editar" element={<CarrierFormPage />} />
      </Routes>
    </MemoryRouter>,
  )

const rowOf = async (name: string) =>
  (await screen.findByText(name)).closest('tr')!

let carriers: Carrier[]

beforeEach(() => {
  carriers = carriersMock.map((carrier) => Carrier.fromJson(carrier.toJSON()))
  vi.spyOn(carrierService, 'getStatuses').mockResolvedValue([
    Status.fromJson({ value: 'ACTIVE', description: 'Activo' }),
    Status.fromJson({ value: 'INACTIVE', description: 'Inactivo' }),
  ])
  vi.spyOn(carrierService, 'getAll').mockImplementation(async () => carriers)
  vi.spyOn(carrierService, 'getById').mockImplementation(async (id) =>
    carriers.find((carrier) => carrier.id === id)!,
  )
})

afterEach(() => {
  vi.restoreAllMocks()
})

test('lists the carriers with their status', async () => {
  renderAt('/transportistas')
  const row = await rowOf('Cruz del Sur')

  expect(within(row).getByText('Inactivo')).toBeTruthy()
  expect(within(row).getByText('Patagonia')).toBeTruthy()
})

test('deleting a carrier shows the error returned by the server', async () => {
  vi.spyOn(carrierService, 'delete').mockRejectedValue(
    new Error('No se puede eliminar Urbano porque tiene envíos asignados'),
  )
  renderAt('/transportistas')
  const row = await rowOf('Urbano')

  await userEvent.click(within(row).getByRole('button', { name: 'Eliminar' }))
  await userEvent.click(
    within(screen.getByRole('dialog')).getByRole('button', {
      name: 'Eliminar',
    }),
  )

  expect(
    await screen.findByText(
      'No se puede eliminar Urbano porque tiene envíos asignados',
    ),
  ).toBeTruthy()
})

test('canceling the dialog does not delete the carrier', async () => {
  const deleteCarrier = vi.spyOn(carrierService, 'delete')
  renderAt('/transportistas')
  const row = await rowOf('Cruz del Sur')

  await userEvent.click(within(row).getByRole('button', { name: 'Eliminar' }))
  await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))

  expect(screen.getByText('Cruz del Sur')).toBeTruthy()
  expect(deleteCarrier).not.toHaveBeenCalled()
})

test('creating a carrier validates the fields and then lists it', async () => {
  vi.spyOn(carrierService, 'create').mockImplementation(async (data) => {
    const carrier = Carrier.fromJson({ ...data.toJSON(), id: 6 })
    carriers.push(carrier)
    return carrier
  })
  renderAt('/transportistas/nuevo')

  await userEvent.click(screen.getByRole('button', { name: 'Guardar' }))
  expect(screen.getByText('Ingresá el nombre')).toBeTruthy()

  await userEvent.type(screen.getByLabelText('Nombre'), 'Vía Cargo')
  await userEvent.type(screen.getByLabelText('Teléfono'), '011-5555-1234')
  await userEvent.type(screen.getByLabelText('Cobertura'), 'Nacional')
  await userEvent.click(screen.getByRole('button', { name: 'Guardar' }))

  expect(await screen.findByText('Vía Cargo')).toBeTruthy()
})

test('editing a carrier with a repeated name shows the error', async () => {
  vi.spyOn(carrierService, 'update').mockRejectedValue(
    new Error('Ya existe un transportista con el nombre OCA'),
  )
  renderAt('/transportistas/4/editar')
  const name = await screen.findByDisplayValue('Urbano')

  await userEvent.clear(name)
  await userEvent.type(name, 'OCA')
  await userEvent.click(screen.getByRole('button', { name: 'Guardar' }))

  expect(
    await screen.findByText('Ya existe un transportista con el nombre OCA'),
  ).toBeTruthy()
})

test('confirming deletion removes only the chosen carrier', async () => {
  vi.spyOn(carrierService, 'delete').mockResolvedValue()
  renderAt('/transportistas')
  const row = await rowOf('Cruz del Sur')

  await userEvent.click(within(row).getByRole('button', { name: 'Eliminar' }))
  await userEvent.click(
    within(screen.getByRole('dialog')).getByRole('button', {
      name: 'Eliminar',
    }),
  )

  expect(carrierService.delete).toHaveBeenCalledWith(5)
  expect(await screen.findByText('Andreani')).toBeTruthy()
  expect(screen.queryByText('Cruz del Sur')).toBeNull()
})

test('opens the edit form for a carrier', async () => {
  renderAt('/transportistas')
  const row = await rowOf('Cruz del Sur')

  await userEvent.click(within(row).getByRole('button', { name: 'Editar' }))
  expect(await screen.findByText('Editar transportista')).toBeTruthy()
})

test('shows the carriers empty message across its five columns', async () => {
  carriers = []
  renderAt('/transportistas')

  expect(
    (
      await screen.findByRole('cell', { name: 'No hay transportistas' })
    ).getAttribute('colspan'),
  ).toBe('5')
  expect(
    screen.getAllByRole('columnheader').map((cell) => cell.textContent),
  ).toEqual(['Nombre', 'Teléfono', 'Cobertura', 'Estado', 'Acciones'])
})
