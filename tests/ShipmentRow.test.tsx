import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { ShipmentRow } from '../src/components/shipments/ShipmentTable/ShipmentRow'
import type { Shipment } from '../src/domain/Shipment'
import { createShipmentsFixture } from './fixtures/shipments'

const renderShipmentRow = (
  shipment: Shipment,
  onDeliver: (shipment: Shipment) => void,
  onView = vi.fn(),
  onEdit = vi.fn(),
) =>
  render(
    <MemoryRouter>
      <Table>
        <TableBody>
          <ShipmentRow
            shipment={shipment}
            carrierName="Andreani"
            onDeliver={onDeliver}
            onView={onView}
            onEdit={onEdit}
          />
        </TableBody>
      </Table>
    </MemoryRouter>,
  )

test.each(['En camino', 'Demorado'] as const)(
  'allows delivery of a shipment with status %s',
  async (status) => {
    const [shipment] = createShipmentsFixture()
    shipment.status = status
    const onDeliver = vi.fn()
    renderShipmentRow(shipment, onDeliver)

    await userEvent.click(screen.getByRole('button', { name: 'Entregar' }))

    expect(onDeliver).toHaveBeenCalledTimes(1)
    expect(onDeliver.mock.calls[0][0]).toBe(shipment)
  },
)

test('hides delivery for a delivered shipment and notifies view and edit', async () => {
  const [shipment] = createShipmentsFixture()
  shipment.status = 'Entregado'
  const onDeliver = vi.fn()
  const onView = vi.fn()
  const onEdit = vi.fn()
  renderShipmentRow(shipment, onDeliver, onView, onEdit)

  expect(screen.queryByRole('button', { name: 'Entregar' })).toBeNull()
  expect(onDeliver).not.toHaveBeenCalled()
  await userEvent.click(screen.getByRole('button', { name: 'Ver' }))
  expect(onView).toHaveBeenCalledWith(shipment)
  await userEvent.click(screen.getByRole('button', { name: 'Editar' }))
  expect(onEdit).toHaveBeenCalledWith(shipment)
})
