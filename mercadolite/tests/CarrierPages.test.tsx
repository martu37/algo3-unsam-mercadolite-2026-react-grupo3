import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { Carriers } from '../src/pages/Carriers'
import { EditCarrier } from '../src/pages/EditCarrier'
import { NewCarrier } from '../src/pages/NewCarrier'

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="transportistas" element={<Carriers />} />
        <Route path="transportistas/nuevo" element={<NewCarrier />} />
        <Route path="transportistas/:id/editar" element={<EditCarrier />} />
      </Routes>
    </MemoryRouter>,
  )

const rowOf = async (name: string) =>
  (await screen.findByText(name)).closest('tr')!

test('lists the carriers with their status', async () => {
  renderAt('/transportistas')
  const row = await rowOf('Cruz del Sur')

  expect(within(row).getByText('Inactivo')).toBeTruthy()
  expect(within(row).getByText('Patagonia')).toBeTruthy()
})

test('deleting a carrier with shipments shows why it cannot be deleted', async () => {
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
  renderAt('/transportistas')
  const row = await rowOf('Cruz del Sur')

  await userEvent.click(within(row).getByRole('button', { name: 'Eliminar' }))
  await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))

  expect(screen.getByText('Cruz del Sur')).toBeTruthy()
})

test('creating a carrier validates the fields and then lists it', async () => {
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
  renderAt('/transportistas/4/editar')
  const name = await screen.findByDisplayValue('Urbano')

  await userEvent.clear(name)
  await userEvent.type(name, 'OCA')
  await userEvent.click(screen.getByRole('button', { name: 'Guardar' }))

  expect(
    await screen.findByText('Ya existe un transportista llamado OCA'),
  ).toBeTruthy()
})
