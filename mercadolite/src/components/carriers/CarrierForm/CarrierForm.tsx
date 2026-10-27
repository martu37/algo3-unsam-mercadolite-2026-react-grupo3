import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import type { CarrierData, CarrierStatus } from '../../../domain/Carrier'
import {
  toCarrierData,
  validateCarrier,
  type CarrierFormValues,
} from '../../../forms/carrierForm'
import { useForm } from '../../../hooks/useForm'
import { FormActions } from '../../form/FormActions/FormActions'
import styles from './CarrierForm.module.css'

const STATUSES: CarrierStatus[] = ['Activo', 'Inactivo']

type CarrierFormProps = {
  initialValues: CarrierFormValues
  onSubmit: (data: CarrierData) => void
}

export function CarrierForm({ initialValues, onSubmit }: CarrierFormProps) {
  const { field, handleSubmit } = useForm(initialValues, validateCarrier)

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) => onSubmit(toCarrierData(values)))}
    >
      <div className={styles.fields}>
        <TextField
          label="Nombre"
          placeholder="Nombre del transportista"
          {...field('name')}
        />
        <TextField
          label="Teléfono"
          placeholder="0810-999-9999"
          {...field('phone')}
        />
        <TextField
          label="Cobertura"
          placeholder="Ej: Nacional, AMBA..."
          {...field('coverage')}
        />
        <TextField select label="Estado" {...field('status')}>
          {STATUSES.map((status) => (
            <MenuItem key={status} value={status}>
              {status}
            </MenuItem>
          ))}
        </TextField>
      </div>
      <FormActions cancelTo="/transportistas" />
    </form>
  )
}
