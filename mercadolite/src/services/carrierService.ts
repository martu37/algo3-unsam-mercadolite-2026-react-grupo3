import type { Carrier } from '../domain/Carrier'
import { carriersMock } from '../mocks/carriersMock'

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

  async create(data: Omit<Carrier, 'id'>): Promise<Carrier> {
    const nextId = Math.max(0, ...carriersMock.map((carrier) => carrier.id)) + 1
    const carrier = { ...data, id: nextId }
    carriersMock.push(carrier)
    return structuredClone(carrier)
  }

  async update(carrier: Carrier): Promise<Carrier> {
    Object.assign(this.find(carrier.id), carrier)
    return structuredClone(carrier)
  }

  async delete(id: number): Promise<void> {
    carriersMock.splice(carriersMock.indexOf(this.find(id)), 1)
  }

  private find(id: number): Carrier {
    const carrier = carriersMock.find((carrier) => carrier.id === id)
    if (!carrier) throw new Error('No se encontró el transportista')
    return carrier
  }
}

export const carrierService = new CarrierService()
