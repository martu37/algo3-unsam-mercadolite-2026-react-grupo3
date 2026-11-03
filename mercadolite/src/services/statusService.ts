import axios from 'axios'
import { Status, type StatusJSON } from '../domain/Status'
import { REST_SERVER_URL } from './constants'

class StatusService {
  async getAll(): Promise<Status[]> {
    const { data } = await axios.get<StatusJSON[]>(`${REST_SERVER_URL}/status`)
    return data.map((status) => Status.fromJson(status))
  }
}

export const statusService = new StatusService()