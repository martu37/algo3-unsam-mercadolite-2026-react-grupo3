import { isFutureDate } from "../utils/validations"
import type { Order } from "./Order"
import type { ValidationError } from "./ValidationError"


export type ShipmentStatus = 'En camino' | 'Demorado' | 'Entregado'

export type ShipmentJSON = {
  id: number
  trackingNumber: string
  client: string
  destination: string
  address: string
  product: string
  carrierId: number
  status: ShipmentStatus
  arrivalDate: string
  deliveredDate: string | null
}


export class Shipment {
  id = 0
  trackingNumber = ''
  customer = ''
  address = ''
  locality = ''
  product = ''
  carrierId = 0
  status: ShipmentStatus = 'En camino'
  estimatedDate = ''
  deliveredDate: string | null = null

  isDelivered(): boolean {
    return this.status === 'Entregado'
  }


  static fromOrder(order: Order, carrierId = 0): Shipment {
    const { address, locality } = Shipment.splitDestination(order.destination)
    return Object.assign(new Shipment(), {
      trackingNumber: order.trackingNumber,
      customer: order.customer,
      address,
      locality,
      product: order.product,
      carrierId,
    })
  }

  private static splitDestination (destination: string): { address: string; locality: string } {
    const separator = destination.lastIndexOf(', ')
    if (separator < 0) return { address: '', locality: destination }
    return {
      address: destination.slice(0, separator),
      locality: destination.slice(separator + 2),
    }
  }


  static fromJSON(json: ShipmentJSON): Shipment {
    return Object.assign(new Shipment(), {
      id: json.id,
      trackingNumber: json.trackingNumber,
      customer: json.client,
      address: json.address,
      locality: json.destination,
      product: json.product,
      carrierId: json.carrierId,
      status: json.status,
      estimatedDate: json.arrivalDate,
      deliveredDate: json.deliveredDate,
    })
  }

  toJSON() {
    return {
      client: this.customer.trim(),
      destination: this.locality.trim(),
      address: this.address.trim(),
      product: this.product.trim(),
      carrierId: this.carrierId,
      arrivalDate: this.estimatedDate,
    }
  }


  validate(originalDate = ''): ValidationError[] {
    const errors: ValidationError[] = []
    if (!this.customer.trim()) {
      errors.push({ field: 'customer', message: 'Ingresa el cliente'})
    }
    if (!this.address.trim()) {
      errors.push({ field: 'address', message: 'Ingresa la direccion' })
    }
    if (!this.locality.trim()) {
      errors.push({ field: 'locality', message: 'Ingresa la localidad' })
    }
    if (!this.product.trim()) {
      errors.push({ field: 'product', message: 'Ingresa el producto' })
    }
    if (!this.carrierId) {
      errors.push({ field: 'carrierId', message: 'Elegí un transportista' })
    }
    if (!this.estimatedDate) {
      errors.push({ field: 'estimatedDate', message: 'Ingresá una fecha' })
    } else if (this.estimatedDate !== originalDate && !isFutureDate(this.estimatedDate)) {
      errors.push({ field: 'estimatedDate', message: 'Elegí una fecha futura' })
    }
    return errors
  }
}
