import type { Carrier, CarrierData } from '../domain/Carrier'
import { carriersMock } from '../mocks/carriersMock'
import { shipmentsMock } from '../mocks/shipmentsMock'

class CarrierService {
  async getAll(): Promise<Carrier[]> {
    return structuredClone(carriersMock)
  }

  async getActive(): Promise<Carrier[]> {
    return structuredClone(
      carriersMock.filter((carrier) => carrier.status === 'Activo'),
    )
  }

  async getById(id: number): Promise<Carrier> {
    return structuredClone(this.find(id))
  }

  async create(data: CarrierData): Promise<Carrier> {
    this.checkUniqueName(data.name)
    const nextId = Math.max(0, ...carriersMock.map((carrier) => carrier.id)) + 1
    const carrier = { ...data, id: nextId }
    carriersMock.push(carrier)
    return structuredClone(carrier)
  }

  async update(id: number, data: CarrierData): Promise<Carrier> {
    const carrier = this.find(id)
    this.checkUniqueName(data.name, id)
    Object.assign(carrier, data)
    return structuredClone(carrier)
  }

  async delete(id: number): Promise<void> {
    const carrier = this.find(id)
    if (shipmentsMock.some((shipment) => shipment.carrierId === id)) {
      throw new Error(
        `No se puede eliminar ${carrier.name} porque tiene envíos asignados`,
      )
    }
    carriersMock.splice(carriersMock.indexOf(carrier), 1)
  }

  private find(id: number): Carrier {
    const carrier = carriersMock.find((carrier) => carrier.id === id)
    if (!carrier) throw new Error('No se encontró el transportista')
    return carrier
  }

  private checkUniqueName(name: string, ownId?: number) {
    const repeated = carriersMock.some(
      (carrier) =>
        carrier.id !== ownId &&
        carrier.name.toLowerCase() === name.trim().toLowerCase(),
    )
    if (repeated) throw new Error(`Ya existe un transportista llamado ${name}`)
  }
}

export const carrierService = new CarrierService()
