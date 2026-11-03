import type { Carrier, CarrierData, CarrierStatus } from '../domain/Carrier'
import { request } from './api'

type CarrierDTO = {
  id: number
  name: string
  phone: string
  coverage: string
  status: string
  statusDescription: string
}

const STATUS_VALUES: Record<CarrierStatus, string> = {
  Activo: 'ACTIVE',
  Inactivo: 'INACTIVE',
}

const toCarrier = ({ statusDescription, ...dto }: CarrierDTO): Carrier => ({
  ...dto,
  status: statusDescription as CarrierStatus,
  })

const toBody = (data: CarrierData) =>
  JSON.stringify({ ...data, status: STATUS_VALUES[data.status] })

class CarrierService {
  async getAll(): Promise<Carrier[]> {
    const carriers = await request<CarrierDTO[]>('/transportistas')
    return carriers.map(toCarrier)
  }

  async getActive(): Promise<Carrier[]> {
    const carriers = await this.getAll()
    return carriers.filter((carrier) => carrier.status === 'Activo')
  }

  async getById(id: number): Promise<Carrier> {
    return toCarrier(await request<CarrierDTO>(`/transportistas/${id}`))
  }

  async create(data: CarrierData): Promise<Carrier> {
    const carrier = await request<CarrierDTO>('/transportistas', {
      method: 'POST',
      body: toBody(data),
    })
    return toCarrier(carrier)
  }

  async update(id: number, data: CarrierData): Promise<Carrier> {
    const carrier = await request<CarrierDTO>(`/transportistas/${id}`, {
      method: 'PUT',
      body: toBody(data),
    })
    return toCarrier(carrier)
  }

  async delete(id: number): Promise<void> {
    await request(`/transportistas/${id}`, { method: 'DELETE' })
  }
}

export const carrierService = new CarrierService()
