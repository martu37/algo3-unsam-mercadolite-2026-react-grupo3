import type { Carrier, CarrierData, CarrierStatus } from '../domain/Carrier'
import axios from 'axios'
import { REST_SERVER_URL } from './constants'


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

const toBody = (data: CarrierData) => ({ ...data, status: STATUS_VALUES[data.status] })
class CarrierService {
  async getAll(): Promise<Carrier[]> {
    const { data } = await
    axios.get<CarrierDTO[]>(`${REST_SERVER_URL}/transportistas`)
    return data.map(toCarrier)
  }

  async getActive(): Promise<Carrier[]> {
    const carriers = await this.getAll()
    return carriers.filter((carrier) => carrier.status === 'Activo')
  }

  async getById(id: number): Promise<Carrier> {
    const { data } = await axios.get<CarrierDTO>(`${REST_SERVER_URL}/transportistas/${id}` )
    return toCarrier(data)
  }

  async create(carrier: CarrierData): Promise<Carrier> {
    const { data } = await axios.post<CarrierDTO>(`${REST_SERVER_URL}/transportistas`, toBody(carrier))
    return toCarrier(data)
  }

  async update(id: number, carrier: CarrierData): Promise<Carrier> {
    const { data } = await axios.put<CarrierDTO>(`${REST_SERVER_URL}/transportistas/${id}`, toBody(carrier))
    return toCarrier(data)
  }

  async delete(id: number): Promise<void> {
    await axios.delete(`${REST_SERVER_URL}/transportistas/${id}`)
  }
}

export const carrierService = new CarrierService()
