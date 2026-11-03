import type { DashboardSummary } from '../domain/DashboardSummary'
import axios from 'axios'
import { REST_SERVER_URL } from './constants'

class DashboardService {
  async getSummary(): Promise<DashboardSummary> {
    const { data } = await axios.get<DashboardSummary>(`${REST_SERVER_URL}/dashboard`)
    return data
  }
}

export const dashboardService = new DashboardService()
