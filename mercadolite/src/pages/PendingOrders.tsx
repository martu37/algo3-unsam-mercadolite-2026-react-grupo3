import Typography from '@mui/material/Typography'
import { OrderTable } from '../components/orders/OrderTable/OrderTable'

export function PendingOrders() {
  return (
    <>
      <Typography variant="h5" component="h1">
        Pendientes
      </Typography>
      <OrderTable />
    </>
  )
}
