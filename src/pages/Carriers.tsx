import { useState } from 'react'
import { useOnInit } from '../hooks/useOnInit'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import { Link, useNavigate } from 'react-router'
import { CarrierTable } from '../components/carriers/CarrierTable/CarrierTable'
import { ConfirmDialog } from '../components/ui/ConfirmDialog/ConfirmDialog'
import { PageTitle } from '../components/ui/PageTitle/PageTitle'
import type { Carrier } from '../domain/Carrier'
import { carrierService } from '../services/carrierService'
import { getErrorMessage } from '../utils/errorHandling'
import styles from './Carriers.module.css'

export function Carriers() {
  const navigate = useNavigate()
  const [carriers, setCarriers] = useState<Carrier[]>([])
  const [toDelete, setToDelete] = useState<Carrier | null>(null)
  const [error, setError] = useState('')

  useOnInit(async () => {
    try {
      setCarriers(await carrierService.getAll())
    } catch (e) {
      setError(getErrorMessage(e))
    }
  })

  const handleDelete = async () => {
    if (!toDelete) return
    setToDelete(null)
    try {
      await carrierService.delete(toDelete.id)
      setCarriers(carriers.filter((carrier) => carrier.id !== toDelete.id))
      setError('')
    } catch (e) {
      setError(getErrorMessage(e))
    }
  }

  const handleEdit = (carrier: Carrier) => navigate(`/transportistas/${carrier.id}/editar`)

  return (
    <>
      <PageTitle
        actions={
          <Button
            component={Link}
            to="/transportistas/nuevo"
            variant="contained"
          >
            + Nuevo transportista
          </Button>
        }
      >
        Transportistas
      </PageTitle>

      {error && (
        <Alert severity="error" className={styles.error}>
          {error}
        </Alert>
      )}

      <CarrierTable carriers={carriers} onDelete={setToDelete} onEdit={handleEdit} />

      <ConfirmDialog
        open={toDelete !== null}
        title="Eliminar transportista"
        message={`¿Seguro que querés eliminar a ${toDelete?.name}?`}
        confirmLabel="Eliminar"
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  )
}
