import {useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'
import MenuItem from '@mui/material/MenuItem'
import Pagination from '@mui/material/Pagination'
import TextField from '@mui/material/TextField'
import { ShipmentTable } from '../components/shipments/ShipmentTable/ShipmentTable'
import { PageTitle } from '../components/ui/PageTitle/PageTitle'
import { SearchBar } from '../components/ui/SearchBar/SearchBar'
import { SectionCard } from '../components/ui/SectionCard/SectionCard'
import type { Carrier } from '../domain/Carrier'
import type { Page } from '../domain/Page'
import type { Shipment, ShipmentStatus } from '../domain/Shipment'
import { carrierService } from '../services/carrierService'
import { shipmentService } from '../services/shipmentService'
import styles from './Shipments.module.css'
import { useOnInit } from '../hooks/useOnInit'
import { statusService } from '../services/statusService'
import type { Status } from '../domain/Status'
import { errorMessage } from '../utils/errorMessage'

const EMPTY_PAGE: Page<Shipment> = { items: [], page: 1, totalPages: 1 }

export function Shipments() {
  const [shipmentPage, setShipmentPage] = useState(EMPTY_PAGE)
  const [carriers, setCarriers] = useState<Carrier[]>([])
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<ShipmentStatus | ''>('')
  const [error, setError] = useState('')

  const [statuses, setStatuses] = useState<Status[]>([])

  useOnInit(() => {
    carrierService
      .getAll()
      .then(setCarriers)
      .catch(() => setError('No se pudieron cargar los transportistas'))
  })

  useOnInit(async () => {
  try {
    setStatuses(await statusService.getAll())
  } catch (e) {
    setError(errorMessage(e, 'No se pudieron cargar los estados'))
  }
})

  useEffect(() => {
    let ignore = false
    shipmentService
      .getPage({ page, search, status: status || undefined })
      .then((result) => {
        if (!ignore) setShipmentPage(result)
      })
      .catch(() => setError('No se pudieron cargar los envíos'))
    return () => {
      ignore = true
    }
  }, [page, search, status])

  const handleSearch = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const handleStatus = (value: ShipmentStatus | '') => {
    setStatus(value)
    setPage(1)
  }

  const handleDeliver = async (shipment: Shipment) => {
    try {
      const delivered = await shipmentService.deliver(shipment.id)
      setShipmentPage({
        ...shipmentPage,
        items: shipmentPage.items.map((item) =>
          item.id === delivered.id ? delivered : item,
        ),
      })
    } catch {
      setError(`No se pudo entregar el envío ${shipment.trackingNumber}`)
    }
  }

  return (
    <>
      <PageTitle actions={<SearchBar value={search} onChange={handleSearch} />}>
        Envíos
      </PageTitle>

      <TextField
        select
        label="Estado"
        value={status}
        onChange={(e) => handleStatus(e.target.value as ShipmentStatus | '')}
        className={styles.statusFilter}
        slotProps={{
          select: { displayEmpty: true },
          inputLabel: { shrink: true },
        }}
      >
        <MenuItem value="">Todos</MenuItem>
        {statuses.map((status) => (
          <MenuItem key={status.value} value={status.description}>
            {status.description}
          </MenuItem>
        ))}
      </TextField>

      {error && (
        <Alert severity="error" className={styles.error}>
          {error}
        </Alert>
      )}

      <SectionCard disablePadding>
        <ShipmentTable
          shipments={shipmentPage.items}
          carriers={carriers}
          onDeliver={handleDeliver}
        />
        <Pagination
          count={shipmentPage.totalPages}
          page={page}
          onChange={(_, value) => setPage(value)}
          className={styles.pagination}
        />
      </SectionCard>
    </>
  )
}
