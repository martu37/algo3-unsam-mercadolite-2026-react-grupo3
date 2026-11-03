import { Status, type StatusJSON } from '../domain/Status'
import { request } from './api'

class StatusService {
  async getAll(): Promise<Status[]> {
    const statuses = await request<StatusJSON[]>('/status')
    return statuses.map((status) => Status.fromJson(status))
  }
}

export const statusService = new StatusService()
