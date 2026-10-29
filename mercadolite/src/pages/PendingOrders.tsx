import { useState } from 'react'
import Typography from '@mui/material/Typography'
import { TableCell, Select, MenuItem, Button } from '@mui/material'
import { useNavigate } from 'react-router'
import { DataTable } from '../components/orders/OrderTable/DataTable'
import { DataRow } from '../components/orders/OrderTable/DataRow'
import type { Order } from '../domain/Order'
import { carriersMock } from '../mocks/carriersMock'
import { ordersMock } from '../mocks/ordersMock'

export function PendingOrders() {
  const navigate = useNavigate()
  
  // Estado para rastrear el transportista seleccionado para cada fila (por ID de pedido)
  const [selectedCarriers, setSelectedCarriers] = useState<Record<number, number>>({})

  const headers = ['Nº DE SEGUIMIENTO', 'CLIENTE', 'DESTINO', 'PRODUCTO', 'TRANSPORTISTA', 'ACCIONES']

  const handleCarrierChange = (orderId: number, carrierId: number) => {
    setSelectedCarriers((prev) => ({ ...prev, [orderId]: carrierId }))
  }

  const handleConfirm = (order: Order) => {
    const carrierId = selectedCarriers[order.id]
    // Mantenemos tu lógica de navegación intacta
    navigate('/formularioEnvio', { state: { order, carrierId } })
  }

  return (
    <>
      <Typography variant="h5" component="h1" gutterBottom>
        Pendientes
      </Typography>
      
      <DataTable headers={headers}>
        {ordersMock.map((order) => (
          <DataRow key={order.id}>
            {/* Celdas de información plana */}
            <TableCell>{order.trackingNumber}</TableCell>
            <TableCell>{order.customer}</TableCell>
            <TableCell>{order.destination}</TableCell>
            <TableCell>{order.product}</TableCell>
            
            {/* Celda del Selector */}
            <TableCell>
              <Select
                size="small"
                displayEmpty
                value={selectedCarriers[order.id] || ''}
                onChange={(e) => handleCarrierChange(order.id, Number(e.target.value))}
              >
                <MenuItem value="">Sin asignar</MenuItem>
                {carriersMock.map((carrier) => (
                  <MenuItem key={carrier.id} value={carrier.id}>
                    {carrier.name}
                  </MenuItem>
                ))}
              </Select>
            </TableCell>
            
            {/* Celda de Acción */}
            <TableCell>
              <Button
                variant="contained"
                disabled={!selectedCarriers[order.id]}
                onClick={() => handleConfirm(order)}
              >
                Confirmar
              </Button>
            </TableCell>
          </DataRow>
        ))}
      </DataTable>
    </>
  )
}