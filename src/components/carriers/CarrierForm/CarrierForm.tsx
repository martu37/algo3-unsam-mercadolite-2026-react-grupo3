import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import type { SubmitEvent } from 'react'
import type { Carrier } from '../../../domain/Carrier'
import type { Status } from '../../../domain/Status'
import { getFieldError, type ValidationError } from '../../../domain/ValidationError'
import { FormActions } from '../../form/FormActions/FormActions'
import styles from './CarrierForm.module.css'

export type CarrierField = 'name' | 'phone' | 'coverage' | 'status'

type CarrierFormProps = {
  carrier: Carrier
  statuses: Status[]
  errors: ValidationError[]
  cancelTo: string
  onChange: (field: CarrierField, value: string) => void
  onSubmit: () => void
}

export function CarrierForm({ carrier, statuses, errors, cancelTo, onChange, onSubmit }: CarrierFormProps) {
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <form noValidate onSubmit={handleSubmit}>
      <div className={styles.fields}>
        <TextField
          label="Nombre"
          placeholder="Nombre del transportista"
          value={carrier.name}
          onChange={(e) => onChange('name', e.target.value)}
          error={Boolean(getFieldError(errors, 'name'))}
          helperText={getFieldError(errors, 'name')}
        />
        <TextField
          label="Teléfono"
          placeholder="Ej: 011 1234-5678"
          value={carrier.phone}
          onChange={(e) => onChange('phone', e.target.value)}
          error={Boolean(getFieldError(errors, 'phone'))}
          helperText={getFieldError(errors, 'phone')}
        />
        <TextField
          label="Cobertura"
          placeholder="Ej: Nacional, AMBA..."
          value={carrier.coverage}
          onChange={(e) => onChange('coverage', e.target.value)}
          error={Boolean(getFieldError(errors, 'coverage'))}
          helperText={getFieldError(errors, 'coverage')}
        />
        <TextField
          select
          label="Estado"
          value={carrier.status}
          onChange={(e) => onChange('status', e.target.value)}
          >
            {statuses.map((status)=>(
              <MenuItem key={status.value} value={status.value}>
                {status.description}
              </MenuItem>
            ))}

        </TextField>
      </div>
      <FormActions cancelTo={cancelTo} />
    </form>
  )
}
