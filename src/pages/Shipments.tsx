import { useState } from 'react'
import { useNavigate } from 'react-router'
import Alert from '@mui/material/Alert'
import MenuItem from '@mui/material/MenuItem'
import Pagination from '@mui/material/Pagination'
import TextField from '@mui/material/TextField'
import { ShipmentTable } from '../components/shipments/ShipmentTable/ShipmentTable'
import { PageTitle } from '../components/ui/PageTitle/PageTitle'
import { SearchBar } from '../components/ui/SearchBar/SearchBar'
import type { Carrier } from '../domain/Carrier'
import type { Page } from '../domain/Page'
import type { Shipment, ShipmentStatus } from '../domain/Shipment'
import { carrierService } from '../services/carrierService'
import { PAGE_SIZE, shipmentService } from '../services/shipmentService'
import styles from './Shipments.module.css'
import { useOnInit } from '../hooks/useOnInit'
import { statusService } from '../services/statusService'
import type { Status } from '../domain/Status'
import { getErrorMessage } from '../utils/errorHandling'

const EMPTY_PAGE: Page<Shipment> = { content: [], page: 1, size: PAGE_SIZE, totalElements: 0, totalPages: 1 }

export function Shipments() {
  const navigate = useNavigate()
  const [shipmentPage, setShipmentPage] = useState(EMPTY_PAGE)
  const [carriers, setCarriers] = useState<Carrier[]>([])
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<ShipmentStatus | ''>('')
  const [error, setError] = useState('')

  const [statuses, setStatuses] = useState<Status[]>([])

  const loadPage = async (
    page: number,
    search: string,
    status: ShipmentStatus | '',
  ) => {
    try {
      setShipmentPage(
        await shipmentService.getPage({
          page,
          search,
          status: status || undefined,
        }),
      )
    } catch (e) {
      setError(getErrorMessage(e))
    }
  }

  useOnInit(async () => {
    try {
      setCarriers(await carrierService.getAll())
      setStatuses(await statusService.getAll())
    } catch (e) {
      setError(getErrorMessage(e))
    }
    await loadPage(1, '', '')
  })

  const handleSearch = (value: string) => {
    setSearch(value)
    setPage(1)
    loadPage(1, value, status)
  }

  const handleStatus = (value: ShipmentStatus | '') => {
    setStatus(value)
    setPage(1)
    loadPage(1, search, value)
  }

  const handlePage = (value: number) => {
    setPage(value)
    loadPage(value, search, status)
  }

  const handleView = (shipment: Shipment) => navigate(`/envios/${shipment.id}`)
  const handleEdit = (shipment: Shipment) =>
    navigate(`/envios/${shipment.id}/editar`)

  const handleDeliver = async (shipment: Shipment) => {
    try {
      const delivered = await shipmentService.deliver(shipment.id)
      setShipmentPage({
        ...shipmentPage,
        content: shipmentPage.content.map((item) =>
          item.id === delivered.id ? delivered : item,
        ),
      })
    } catch (e) {
      setError(getErrorMessage(e))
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

      <ShipmentTable
        shipments={shipmentPage.content}
        carriers={carriers}
        onView={handleView}
        onEdit={handleEdit}
        onDeliver={handleDeliver}

        footer={
          <Pagination
            count={shipmentPage.totalPages}
            page={page}
            onChange={(_, value) => handlePage(value)}
            className={styles.pagination}
          />
        }
      />
    </>
  )
}
