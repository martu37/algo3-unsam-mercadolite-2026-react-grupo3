import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PendingOrdersTable } from '../src/components/orders/PendingOrdersTable/PendingOrdersTable'
import type { Order } from '../src/domain/Order'
import { carriersMock } from '../src/mocks/carriersMock'
import { ordersFixture } from './fixtures/orders'

const tableFor = (
  orders: Order[],
  onConfirm: (order: Order, carrierId: number) => void,
) => (
  <PendingOrdersTable
    orders={orders}
    carriers={carriersMock}
    onConfirm={onConfirm}
  />
)

test('keeps the selection tied to the order id and uses the latest object and callback', async () => {
  const orders = ordersFixture.slice(0, 2)
  const originalConfirm = vi.fn()
  const onConfirm = vi.fn()
  const { rerender } = render(tableFor(orders, originalConfirm))
  const first = screen.getByText(orders[0].trackingNumber).closest('tr')!
  await userEvent.click(within(first).getByRole('combobox'))
  await userEvent.click(screen.getByRole('option', { name: 'OCA' }))

  const updatedOrder = { ...orders[0], customer: 'Rocío actualizada' }
  rerender(tableFor([orders[1], updatedOrder], onConfirm))

  const selected = screen.getByText(updatedOrder.trackingNumber).closest('tr')!
  const unselected = screen.getByText(orders[1].trackingNumber).closest('tr')!
  expect(within(selected).getByRole('combobox').textContent).toBe('OCA')
  expect(within(selected).getByText('Rocío actualizada')).toBeTruthy()
  expect(
    within(unselected)
      .getByRole('button', { name: 'Confirmar' })
      .hasAttribute('disabled'),
  ).toBe(true)
  await userEvent.click(
    within(selected).getByRole('button', { name: 'Confirmar' }),
  )
  expect(onConfirm.mock.calls[0][0]).toBe(updatedOrder)
  expect(onConfirm).toHaveBeenCalledWith(updatedOrder, 2)
  expect(originalConfirm).not.toHaveBeenCalled()
})

test('resets the selection when an order is removed and later shown again', async () => {
  const orders = ordersFixture.slice(0, 2)
  const onConfirm = vi.fn()
  const { rerender } = render(tableFor(orders, onConfirm))
  const first = screen.getByText(orders[0].trackingNumber).closest('tr')!
  await userEvent.click(within(first).getByRole('combobox'))
  await userEvent.click(screen.getByRole('option', { name: 'OCA' }))

  rerender(tableFor([orders[1]], onConfirm))
  expect(screen.queryByText(orders[0].trackingNumber)).toBeNull()

  rerender(tableFor(orders, onConfirm))
  const restored = screen.getByText(orders[0].trackingNumber).closest('tr')!
  expect(within(restored).getByRole('combobox').textContent).toBe('Sin asignar')
  expect(
    within(restored)
      .getByRole('button', { name: 'Confirmar' })
      .hasAttribute('disabled'),
  ).toBe(true)
})
