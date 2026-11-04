import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { carriersMock } from '../src/mocks/carriersMock'
import { Shipments } from '../src/pages/Shipments'
import { carrierService } from '../src/services/carrierService'
import { shipmentService } from '../src/services/shipmentService'
import { Status } from '../src/domain/Status'
import { statusService } from '../src/services/statusService'

const renderShipments = () =>
  render(
    <MemoryRouter>
      <Shipments />
    </MemoryRouter>,
  )

const rowOf = async (trackingNumber: string) =>
  (await screen.findByText(trackingNumber)).closest('tr')!

beforeEach(() => {
  vi.spyOn(carrierService, 'getAll').mockResolvedValue(carriersMock)
  vi.spyOn(statusService, 'getAll').mockResolvedValue([
    Status.fromJson({ value: 'IN_TRANSIT', description: 'En camino' }),
    Status.fromJson({ value: 'DELAYED', description: 'Demorado' }),
    Status.fromJson({ value: 'DELIVERED', description: 'Entregado' }),
  ])
})

afterEach(() => {
  vi.restoreAllMocks()
})

test('shows 10 shipments per page with the carrier name', async () => {
  renderShipments()
  const row = await rowOf('AR-100234')

  expect(within(row).getByText('Andreani')).toBeTruthy()
  expect(screen.getAllByRole('row')).toHaveLength(11)
})

test('goes to the next page', async () => {
  renderShipments()
  await rowOf('AR-100234')

  await userEvent.click(screen.getByRole('button', { name: 'Go to page 2' }))

  expect(await screen.findByText('AR-100247')).toBeTruthy()
  expect(screen.queryByText('AR-100234')).toBeNull()
})

test('filters by status', async () => {
  renderShipments()
  await rowOf('AR-100234')

  await userEvent.click(screen.getByRole('combobox', { name: 'Estado' }))
  await userEvent.click(screen.getByRole('option', { name: 'Demorado' }))

  expect(await screen.findByText('AR-100240')).toBeTruthy()
  expect(screen.queryByText('AR-100234')).toBeNull()
})

test('delivering a shipment updates its status and hides the button', async () => {
  renderShipments()
  const row = await rowOf('AR-100235')

  await userEvent.click(within(row).getByRole('button', { name: 'Entregar' }))

  expect(await within(row).findByText('Entregado')).toBeTruthy()
  expect(within(row).queryByRole('button', { name: 'Entregar' })).toBeNull()
})

test('shows an error when the delivery fails', async () => {
  vi.spyOn(shipmentService, 'deliver').mockRejectedValue(new Error())
  renderShipments()
  const row = await rowOf('AR-100239')

  await userEvent.click(within(row).getByRole('button', { name: 'Entregar' }))

  expect(
    await screen.findByText('No se pudo entregar el envío AR-100239'),
  ).toBeTruthy()
})
