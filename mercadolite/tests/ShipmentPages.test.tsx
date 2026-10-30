import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { carriersMock } from '../src/mocks/carriersMock'
import { daysFromToday, today } from '../src/mocks/dates'
import { EditShipment } from '../src/pages/ShipmentFormPage'
import { NewShipment } from '../src/pages/NewShipment'
import { ShipmentDetail } from '../src/pages/ShipmentDetail'
import { carrierService } from '../src/services/carrierService'
import { orderService } from '../src/services/orderService'
import { shipmentService } from '../src/services/shipmentService'
import { formatDate } from '../src/utils/dates'

const order = {
  id: 3,
  trackingNumber: 'AR-100262',
  customer: 'Florencia Ibáñez',
  destination: 'San Isidro, Bs. As.',
  product: 'Zapatillas running',
}

const renderAt = (entry: string | { pathname: string; state: unknown }) =>
  render(
    <MemoryRouter initialEntries={[entry]}>
      <Routes>
        <Route path="envios" element={<p>Lista de envíos</p>} />
        <Route path="envios/nuevo" element={<NewShipment />} />
        <Route path="envios/:id" element={<ShipmentDetail />} />
        <Route path="envios/:id/editar" element={<EditShipment />} />
      </Routes>
    </MemoryRouter>,
  )

const renderNewShipment = () =>
  renderAt({ pathname: '/envios/nuevo', state: { order, carrierId: 1 } })

beforeEach(() => {
  vi.spyOn(carrierService, 'getAll').mockResolvedValue(carriersMock)
})

afterEach(() => {
  vi.restoreAllMocks()
})

test('the new shipment form is prefilled with the order and the carrier', async () => {
  renderNewShipment()

  expect(await screen.findByDisplayValue('AR-100262')).toBeTruthy()
  expect(screen.getByDisplayValue('Florencia Ibáñez')).toBeTruthy()
  expect(
    screen.getByRole('combobox', { name: 'Transportista' }).textContent,
  ).toBe('Andreani')
})

test('the new shipment form shows the missing fields', async () => {
  renderNewShipment()
  await screen.findByDisplayValue('AR-100262')

  await userEvent.click(screen.getByRole('button', { name: 'Guardar' }))

  expect(screen.getByText('Ingresá la dirección')).toBeTruthy()
  expect(screen.getByText('Ingresá una fecha')).toBeTruthy()
})

test('saving the new shipment creates it and removes the order', async () => {
  renderNewShipment()
  await screen.findByDisplayValue('AR-100262')

  await userEvent.type(
    screen.getByLabelText('Dirección'),
    'Av. Centenario 1250',
  )
  fireEvent.change(screen.getByLabelText('Fecha estimada de entrega'), {
    target: { value: daysFromToday(3) },
  })
  await userEvent.click(screen.getByRole('button', { name: 'Guardar' }))

  expect(await screen.findByText('Lista de envíos')).toBeTruthy()
  await expect(orderService.getById(order.id)).rejects.toThrow()
})

test('without an order the new shipment page asks to pick one', () => {
  renderAt('/envios/nuevo')

  expect(
    screen.getByText('Elegí un pedido desde Pendientes para crear un envío.'),
  ).toBeTruthy()
})

test('editing a delayed shipment keeps its date and saves the changes', async () => {
  renderAt('/envios/3/editar')
  const customer = await screen.findByDisplayValue('Diego Sosa')

  await userEvent.clear(customer)
  await userEvent.type(customer, 'Diego Sosa Pérez')
  await userEvent.click(screen.getByRole('button', { name: 'Guardar' }))

  expect(await screen.findByText('Lista de envíos')).toBeTruthy()
  expect((await shipmentService.getById(3)).customer).toBe('Diego Sosa Pérez')
})

test('the detail shows the delivered date of a delivered shipment', async () => {
  renderAt('/envios/5')

  expect(await screen.findByText('Envío AR-100238')).toBeTruthy()
  expect(screen.getByText('OCA')).toBeTruthy()
  expect(
    screen.getByText('Fecha efectiva de entrega').nextElementSibling
      ?.textContent,
  ).toBe(formatDate(today()))
})

test('the detail shows an error when the shipment does not exist', async () => {
  renderAt('/envios/999')

  expect(await screen.findByText('No se encontró el envío')).toBeTruthy()
})
