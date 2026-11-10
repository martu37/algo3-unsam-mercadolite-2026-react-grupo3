import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axios from 'axios'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router'
import type { Order } from '../src/domain/Order'
import { carriersMock } from '../src/mocks/carriersMock'
import { PendingOrders } from '../src/pages/PendingOrders'
import { REST_SERVER_URL } from '../src/services/constants'
import { ordersFixture } from './fixtures/orders'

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

let orders: Order[]
const carriersJSON = carriersMock.map((carrier) => carrier.toJSON())

beforeEach(() => {
  orders = ordersFixture.slice()
  vi.spyOn(axios, 'get').mockImplementation(async (url) => {
    if (url === `${REST_SERVER_URL}/transportistas`) {
      return { data: carriersJSON }
    }
    if (url === `${REST_SERVER_URL}/pedidos`) {
      return { data: orders }
    }
    throw new Error(`Solicitud inesperada: ${url}`)
  })
})

afterEach(() => {
  vi.restoreAllMocks()
})

test('shows the pending orders', async () => {
  renderPendingOrders()

  expect(await screen.findByText('AR-100260')).toBeTruthy()
  expect(screen.getByText('Ignacio Peralta')).toBeTruthy()
  expect(axios.get).toHaveBeenCalledWith(`${REST_SERVER_URL}/pedidos`, {
    params: { searchParam: undefined },
  })
})

test('filters the orders with the search bar', async () => {
  renderPendingOrders()
  await screen.findByText('AR-100260')

  vi.mocked(axios.get).mockResolvedValue({ data: [ordersFixture[3]] })
  await userEvent.type(
    screen.getByPlaceholderText('Buscar por nº o cliente'),
    'gonzalo',
  )

  expect(await screen.findByText('Gonzalo Ríos')).toBeTruthy()
  expect(screen.queryByText('AR-100260')).toBeNull()
  expect(axios.get).toHaveBeenLastCalledWith(`${REST_SERVER_URL}/pedidos`, {
    params: { searchParam: 'gonzalo' },
  })
})

test('confirming an order goes to the form with the chosen carrier', async () => {
  renderPendingOrders()
  const row = (await screen.findByText('AR-100260')).closest('tr')!

  await userEvent.click(within(row).getByRole('combobox'))
  expect(screen.queryByRole('option', { name: 'Cruz del Sur' })).toBeNull()
  await userEvent.click(screen.getByRole('option', { name: 'OCA' }))
  await userEvent.click(within(row).getByRole('button', { name: 'Confirmar' }))

  expect(
    screen.getByText('Formulario de AR-100260 con transportista 2'),
  ).toBeTruthy()
})

test('shows an error when the orders cannot be loaded', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  vi.mocked(axios.get)
    .mockResolvedValueOnce({ data: carriersJSON })
    .mockRejectedValueOnce(new Error('Falló la carga'))

  renderPendingOrders()

  expect(
    await screen.findByText('No se pudieron cargar los pedidos'),
  ).toBeTruthy()
})

test('keeps the carrier selection independent for each order', async () => {
  renderPendingOrders()
  const first = (await screen.findByText('AR-100260')).closest('tr')!
  const second = screen.getByText('AR-100261').closest('tr')!

  expect(
    within(first)
      .getByRole('button', { name: 'Confirmar' })
      .hasAttribute('disabled'),
  ).toBe(true)
  await userEvent.click(within(first).getByRole('combobox'))
  await userEvent.click(screen.getByRole('option', { name: 'OCA' }))

  expect(
    within(first)
      .getByRole('button', { name: 'Confirmar' })
      .hasAttribute('disabled'),
  ).toBe(false)
  expect(
    within(second)
      .getByRole('button', { name: 'Confirmar' })
      .hasAttribute('disabled'),
  ).toBe(true)

  await userEvent.click(within(second).getByRole('combobox'))
  await userEvent.click(screen.getByRole('option', { name: 'Andreani' }))
  expect(within(first).getByRole('combobox').textContent).toBe('OCA')
  expect(within(second).getByRole('combobox').textContent).toBe('Andreani')

  await userEvent.click(within(first).getByRole('combobox'))
  await userEvent.click(screen.getByRole('option', { name: 'Sin asignar' }))
  expect(
    within(first)
      .getByRole('button', { name: 'Confirmar' })
      .hasAttribute('disabled'),
  ).toBe(true)
})

test('shows the pending orders empty message across its six columns', async () => {
  orders = []
  renderPendingOrders()

  const empty = await screen.findByRole('cell', {
    name: 'No hay pedidos pendientes',
  })
  expect(empty.getAttribute('colspan')).toBe('6')
  expect(
    screen.getAllByRole('columnheader').map((cell) => cell.textContent),
  ).toEqual([
    'N° de seguimiento',
    'Cliente',
    'Destino',
    'Producto',
    'Transportista',
    'Acciones',
  ])
})
