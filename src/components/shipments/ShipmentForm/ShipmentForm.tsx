import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import type { SubmitEvent } from 'react'
import type { Shipment } from '../../../domain/Shipment'
import { getFieldError, type ValidationError } from '../../../domain/ValidationError'
import { FormActions } from '../../form/FormActions/FormActions'
import styles from './ShipmentForm.module.css'
import type { Carrier } from '../../../domain/Carrier'

export type ShipmentField = 'carrierId' | 'estimatedDate'

type ShipmentFormProps = {
  shipment: Shipment
  carriers: Carrier[]
  errors: ValidationError[]
  cancelTo: string
  onChange: (field: ShipmentField, value: string | number) => void
  onSubmit: () => void
}

export function ShipmentForm({ shipment, carriers, errors, cancelTo, onChange, onSubmit, }: ShipmentFormProps) {
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <form noValidate onSubmit={handleSubmit}>
      <div className={styles.fields}>
        <TextField 
          label="N° de seguimiento"
          value={shipment.trackingNumber}
          slotProps={{input: {readOnly: true}}}
        />
        <TextField 
          label="Cliente" 
          value={shipment.customer}
          slotProps={{input: {readOnly: true}}}
        />
        <TextField
          label="Dirección" 
          value={shipment.address}
          slotProps={{input: {readOnly: true}}}

        />
        <TextField
          label="Localidad" 
          value={shipment.locality}
          slotProps={{input: {readOnly: true}}}
        />
        <TextField
          label="Producto" 
          value={shipment.product}
          slotProps={{input: {readOnly: true}}}
        />
        <TextField
          select 
          label="Transportista"
          value={shipment.carrierId || ''}
          onChange={(e) => onChange('carrierId', Number(e.target.value))}
          error={Boolean(getFieldError(errors, 'carrierId'))}
          helperText={getFieldError(errors, 'carrierId')} 
          >
            {carriers.map((carrier) => (
              <MenuItem
                key={carrier.id}
                value={carrier.id}
                disabled={!carrier.isActive()}
              >
                {carrier.name}
              </MenuItem>
            ))}
        </TextField>
        <TextField
          type="date"
          label="Fecha estimada de entrega" 
          value={shipment.estimatedDate}
          onChange={(e) => onChange('estimatedDate', e.target.value)}
          error={Boolean(getFieldError(errors, 'estimatedDate'))}
          helperText={getFieldError(errors, 'estimatedDate')}
        />
      </div>
      <FormActions cancelTo={cancelTo} />
    </form>
  )
}
