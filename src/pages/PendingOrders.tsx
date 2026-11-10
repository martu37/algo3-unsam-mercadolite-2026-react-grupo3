import { useRef, useState } from 'react'
import { useOnInit } from '../hooks/useOnInit'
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
import { getErrorMesagge } from '../utils/errorHandling'

export function PendingOrders() {
  const navigate = useNavigate()
  const [orders, setOrders] = useState<Order[]>([])
  const [carriers, setCarriers] = useState<Carrier[]>([])
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const lastSearch = useRef('')

  const loadOrders = async (search: string) => {
    lastSearch.current = search
    try {
      const result = await orderService.getPending(search)
      if (search !== lastSearch.current) return
      setOrders(result)
      setError('')
    } catch (e) {
      if(search !== lastSearch.current) return
      setError(getErrorMesagge(e))
    }
  }

  useOnInit(async () => {
    try {
      setCarriers(await carrierService.getActive())
    } catch (e) {
      setError(getErrorMesagge(e))
    }
    await loadOrders('')
  })

  const handleSearch = (value: string) => {
    setSearch(value)
    loadOrders(value)
  }

  const handleConfirm = (order: Order, carrierId: number) =>
    navigate('/envios/nuevo', { state: { order, carrierId } })

  return (
    <>
      <PageTitle
        subtitle="Envíos con los datos del cliente cargados. Asigná un transportista y confirmá para pasarlos a Envíos."
        actions={<SearchBar value={search} onChange={handleSearch} />}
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
