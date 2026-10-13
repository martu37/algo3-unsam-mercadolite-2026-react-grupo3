import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import OrderTable from '../components/table/OrderTable'

export function Pendientes() {
  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        Pendientes
      </Typography>
      <span>Envios con los datos del cliente cargados. Asigna un transportista y confirma para pasarlos a envios.</span>

      <OrderTable />
    </Stack>
  )
}