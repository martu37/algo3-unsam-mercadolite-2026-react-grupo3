import type { Order } from '../domain/Order'
import type { Shipment, ShipmentData } from '../domain/Shipment'
import type { FormErrors } from '../hooks/useForm'
import { isBlank, isFutureDate } from '../utils/validations'

export type ShipmentFormValues = {
  trackingNumber: string
  customer: string
  address: string
  locality: string
  product: string
  carrierId: string
  estimatedDate: string
}

const TRACKING_NUMBER_FORMAT = /^AR-\d{6}$/

export const fromOrder = (
  order: Order,
  carrierId?: number,
): ShipmentFormValues => ({
  trackingNumber: order.trackingNumber,
  customer: order.customer,
  address: '',
  locality: order.destination,
  product: order.product,
  carrierId: carrierId ? String(carrierId) : '',
  estimatedDate: '',
})

export const fromShipment = (shipment: Shipment): ShipmentFormValues => ({
  trackingNumber: shipment.trackingNumber,
  customer: shipment.customer,
  address: shipment.address,
  locality: shipment.locality,
  product: shipment.product,
  carrierId: String(shipment.carrierId),
  estimatedDate: shipment.estimatedDate,
})

export const toShipmentData = (values: ShipmentFormValues): ShipmentData => ({
  ...values,
  trackingNumber: values.trackingNumber.trim(),
  customer: values.customer.trim(),
  address: values.address.trim(),
  locality: values.locality.trim(),
  product: values.product.trim(),
  carrierId: Number(values.carrierId),
})

export function validateShipment(
  values: ShipmentFormValues,
  originalDate = '',
): FormErrors<ShipmentFormValues> {
  const errors: FormErrors<ShipmentFormValues> = {}

  if (isBlank(values.trackingNumber)) {
    errors.trackingNumber = 'Ingresá el número de seguimiento'
  } else if (!TRACKING_NUMBER_FORMAT.test(values.trackingNumber.trim())) {
    errors.trackingNumber = 'Usá el formato AR-000000'
  }
  if (isBlank(values.customer)) errors.customer = 'Ingresá el cliente'
  if (isBlank(values.address)) errors.address = 'Ingresá la dirección'
  if (isBlank(values.locality)) errors.locality = 'Ingresá la localidad'
  if (isBlank(values.product)) errors.product = 'Ingresá el producto'
  if (!values.carrierId) errors.carrierId = 'Elegí un transportista'
  if (!values.estimatedDate) {
    errors.estimatedDate = 'Ingresá una fecha'
  } else if (
    values.estimatedDate !== originalDate &&
    !isFutureDate(values.estimatedDate)
  ) {
    errors.estimatedDate = 'Elegí una fecha futura'
  }

  return errors
}
