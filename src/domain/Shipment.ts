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
    return Object.assign(new Shipment(), {
      trackingNumber: order.trackingNumber,
      customer: order.customer,
      locality: order.destination,
      address: order.address,
      product: order.product,
      carrierId,
    })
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
      carrierId: this.carrierId,
      arrivalDate: this.estimatedDate,
    }
  }


  validate(originalDate = ''): ValidationError[] {
    const errors: ValidationError[] = []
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
