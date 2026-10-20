import Typography from '@mui/material/Typography'
import { useNavigate } from 'react-router'
import { OrderTable } from '../components/orders/OrderTable/OrderTable'
import type { Order } from '../domain/Order'
import { carriersMock } from '../mocks/carriersMock'
import { ordersMock } from '../mocks/ordersMock'

export function PendingOrders() {
  const navigate = useNavigate()

  const handleConfirm = (order: Order, carrierId: number) =>
    navigate('/formularioEnvio', { state: { order, carrierId } })

  return (
    <>
      <Typography variant="h5" component="h1">
        Pendientes
      </Typography>
      <OrderTable orders={ordersMock} carriers={carriersMock} onConfirm={handleConfirm} />
    </>
  )
}