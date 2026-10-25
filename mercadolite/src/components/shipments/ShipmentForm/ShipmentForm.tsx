import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import type { Carrier } from '../../../domain/Carrier'
import type { ShipmentData } from '../../../domain/Shipment'
import {
  toShipmentData,
  validateShipment,
  type ShipmentFormValues,
} from '../../../forms/shipmentForm'
import { useForm } from '../../../hooks/useForm'
import { FormActions } from '../../form/FormActions/FormActions'
import styles from './ShipmentForm.module.css'

type ShipmentFormProps = {
  initialValues: ShipmentFormValues
  carriers: Carrier[]
  cancelTo: string
  onSubmit: (data: ShipmentData) => void
}

export function ShipmentForm({
  initialValues,
  carriers,
  cancelTo,
  onSubmit,
}: ShipmentFormProps) {
  const { field, handleSubmit } = useForm(initialValues, (values) =>
    validateShipment(values, initialValues.estimatedDate),
  )

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) => onSubmit(toShipmentData(values)))}
    >
      <div className={styles.fields}>
        <TextField label="N° de seguimiento" {...field('trackingNumber')} />
        <TextField label="Cliente" {...field('customer')} />
        <TextField label="Dirección" {...field('address')} />
        <TextField label="Localidad" {...field('locality')} />
        <TextField label="Producto" {...field('product')} />
        <TextField select label="Transportista" {...field('carrierId')}>
          {carriers.map((carrier) => (
            <MenuItem
              key={carrier.id}
              value={String(carrier.id)}
              disabled={carrier.status === 'Inactivo'}
            >
              {carrier.name}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          type="date"
          label="Fecha estimada de entrega"
          {...field('estimatedDate')}
          slotProps={{ inputLabel: { shrink: true } }}
        />
      </div>
      <FormActions cancelTo={cancelTo} />
    </form>
  )
}
