import { useNavigate } from 'react-router'
import { OrderTable } from '../components/orders/OrderTable/OrderTable'
import { PageTitle } from '../components/ui/PageTitle/PageTitle'
import type { Order } from '../domain/Order'
import { carriersMock } from '../mocks/carriersMock'
import { ordersMock } from '../mocks/ordersMock'

export function PendingOrders() {
  const navigate = useNavigate()

  const handleConfirm = (order: Order, carrierId: number) =>
    navigate('/formularioEnvio', { state: { order, carrierId } })

  return (
    <>
      <PageTitle>Pendientes</PageTitle>
      <OrderTable orders={ordersMock} carriers={carriersMock} onConfirm={handleConfirm} />
    </>
  )
}