import { useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import { Link } from 'react-router'
import { CarrierTable } from '../components/carriers/CarrierTable/CarrierTable'
import { ConfirmDialog } from '../components/ui/ConfirmDialog/ConfirmDialog'
import { PageTitle } from '../components/ui/PageTitle/PageTitle'
import { SectionCard } from '../components/ui/SectionCard/SectionCard'
import type { Carrier } from '../domain/Carrier'
import { carrierService } from '../services/carrierService'
import { errorMessage } from '../utils/errorMessage'
import styles from './Carriers.module.css'

export function Carriers() {
  const [carriers, setCarriers] = useState<Carrier[]>([])
  const [toDelete, setToDelete] = useState<Carrier | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    carrierService
      .getAll()
      .then(setCarriers)
      .catch(() => setError('No se pudieron cargar los transportistas'))
  }, [])

  const handleDelete = async () => {
    if (!toDelete) return
    setToDelete(null)
    try {
      await carrierService.delete(toDelete.id)
      setCarriers(carriers.filter((carrier) => carrier.id !== toDelete.id))
      setError('')
    } catch (e) {
      setError(errorMessage(e, 'No se pudo eliminar el transportista'))
    }
  }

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

      <SectionCard disablePadding>
        <CarrierTable carriers={carriers} onDelete={setToDelete} />
      </SectionCard>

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
