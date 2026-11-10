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
) =>
  render(
    <MemoryRouter>
      <Table>
        <TableBody>
          <ShipmentRow
            shipment={shipment}
            carrierName="Andreani"
            onDeliver={onDeliver}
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

test('hides delivery for a delivered shipment and keeps its view and edit links', () => {
  const [shipment] = createShipmentsFixture()
  shipment.status = 'Entregado'
  const onDeliver = vi.fn()
  renderShipmentRow(shipment, onDeliver)

  expect(screen.queryByRole('button', { name: 'Entregar' })).toBeNull()
  expect(onDeliver).not.toHaveBeenCalled()
  expect(screen.getByRole('link', { name: 'Ver' }).getAttribute('href')).toBe(
    `/envios/${shipment.id}`,
  )
  expect(screen.getByRole('link', { name: 'Editar' }).getAttribute('href')).toBe(
    `/envios/${shipment.id}/editar`,
  )
})
