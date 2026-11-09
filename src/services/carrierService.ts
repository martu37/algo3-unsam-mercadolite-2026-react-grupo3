import axios from 'axios'
import { Carrier, type CarrierJSON } from '../domain/Carrier'
import { Status, type StatusJSON } from '../domain/Status'
import { REST_SERVER_URL } from './constants'


class CarrierService {
  
  async getAll(): Promise<Carrier[]> {
    const { data } = await axios.get<CarrierJSON[]>(`${REST_SERVER_URL}/transportistas`)
    return data.map((carrier) => Carrier.fromJson(carrier))
  }

  async getActive(): Promise<Carrier[]> {
    const carriers = await this.getAll()
    return carriers.filter((carrier) => carrier.isActive())
  }

  async getById(id: number): Promise<Carrier> {
    const { data } = await axios.get<CarrierJSON>(`${REST_SERVER_URL}/transportistas/${id}`)
    return Carrier.fromJson(data)
  }

  async getStatuses(): Promise<Status[]> {
    const { data } = await axios.get<StatusJSON[]>(`${REST_SERVER_URL}/transportistas/estados`)
    return data.map((status) => Status.fromJson(status))
  }

  async create(carrier: Carrier): Promise<Carrier> {
    const { data } = await axios.post<CarrierJSON>(`${REST_SERVER_URL}/transportistas`, carrier.toJSON())
    return Carrier.fromJson(data)
  }

  async update(carrier: Carrier): Promise<Carrier> {
    const { data } = await axios.put<CarrierJSON>(
      `${REST_SERVER_URL}/transportistas/${carrier.id}`,
      carrier.toJSON(),
    )
    return Carrier.fromJson(data)
  }

  async delete(id: number): Promise<void> {
    await axios.delete(`${REST_SERVER_URL}/transportistas/${id}`)
  }
}

export const carrierService = new CarrierService()
