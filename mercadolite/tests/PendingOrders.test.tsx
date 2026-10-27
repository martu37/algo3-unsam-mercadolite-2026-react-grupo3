import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router'
import { carriersMock } from '../src/mocks/carriersMock'
import { PendingOrders } from '../src/pages/PendingOrders'
import { carrierService } from '../src/services/carrierService'
import { orderService } from '../src/services/orderService'

function FormStub() {
  const { state } = useLocation()
  return (
    <p>
      Formulario de {state.order.trackingNumber} con transportista{' '}
      {state.carrierId}
    </p>
  )
}

const renderPendingOrders = () =>
  render(
    <MemoryRouter initialEntries={['/pendientes']}>
      <Routes>
        <Route path="pendientes" element={<PendingOrders />} />
        <Route path="envios/nuevo" element={<FormStub />} />
      </Routes>
    </MemoryRouter>,
  )

beforeEach(() => {
  vi.spyOn(carrierService, 'getAll').mockResolvedValue(carriersMock)
})

afterEach(() => {
  vi.restoreAllMocks()
})

test('shows the pending orders', async () => {
  renderPendingOrders()

  expect(await screen.findByText('AR-100260')).toBeTruthy()
  expect(screen.getByText('Ignacio Peralta')).toBeTruthy()
})

test('filters the orders with the search bar', async () => {
  renderPendingOrders()
  await screen.findByText('AR-100260')

  await userEvent.type(
    screen.getByPlaceholderText('Buscar por nº o cliente'),
    'gonzalo',
  )

  expect(await screen.findByText('Gonzalo Ríos')).toBeTruthy()
  expect(screen.queryByText('AR-100260')).toBeNull()
})

test('confirming an order goes to the form with the chosen carrier', async () => {
  renderPendingOrders()
  const row = (await screen.findByText('AR-100260')).closest('tr')!

  await userEvent.click(within(row).getByRole('combobox'))
  await userEvent.click(screen.getByRole('option', { name: 'OCA' }))
  await userEvent.click(within(row).getByRole('button', { name: 'Confirmar' }))

  expect(
    screen.getByText('Formulario de AR-100260 con transportista 2'),
  ).toBeTruthy()
})

test('shows an error when the orders cannot be loaded', async () => {
  vi.spyOn(orderService, 'getPending').mockRejectedValue(new Error())

  renderPendingOrders()

  expect(
    await screen.findByText('No se pudieron cargar los pedidos'),
  ).toBeTruthy()
})
