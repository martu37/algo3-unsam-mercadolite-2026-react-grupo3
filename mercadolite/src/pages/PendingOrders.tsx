import { useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'
import { useNavigate } from 'react-router'
import { OrderTable } from '../components/orders/OrderTable/OrderTable'
import { PageTitle } from '../components/ui/PageTitle/PageTitle'
import { SearchBar } from '../components/ui/SearchBar/SearchBar'
import { SectionCard } from '../components/ui/SectionCard/SectionCard'
import type { Carrier } from '../domain/Carrier'
import type { Order } from '../domain/Order'
import { carrierService } from '../services/carrierService'
import { orderService } from '../services/orderService'

export function PendingOrders() {
  const navigate = useNavigate()
  const [orders, setOrders] = useState<Order[]>([])
  const [carriers, setCarriers] = useState<Carrier[]>([])
  const [search, setSearch] = useState('')
  const [error, setError] = useState(false)

  useEffect(() => {
    carrierService
      .getActive()
      .then(setCarriers)
      .catch(() => setError(true))
  }, [])

  useEffect(() => {
    let ignore = false
    orderService
      .getPending(search)
      .then((orders) => {
        if (!ignore) setOrders(orders)
      })
      .catch(() => setError(true))
    return () => {
      ignore = true
    }
  }, [search])

  const handleConfirm = (order: Order, carrierId: number) =>
    navigate('/formularioEnvio', { state: { order, carrierId } })

  return (
    <>
      <PageTitle
        subtitle="Envíos con los datos del cliente cargados. Asigná un transportista y confirmá para pasarlos a Envíos."
        actions={<SearchBar value={search} onChange={setSearch} />}
      >
        Pendientes
      </PageTitle>

      {error && (
        <Alert severity="error">No se pudieron cargar los pedidos</Alert>
      )}

      <SectionCard disablePadding>
        <OrderTable
          orders={orders}
          carriers={carriers}
          onConfirm={handleConfirm}
        />
      </SectionCard>
    </>
  )
}
