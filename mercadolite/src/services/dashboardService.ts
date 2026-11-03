import type { DashboardSummary } from '../domain/DashboardSummary'
import { request } from './api'

class DashboardService {
  async getSummary(): Promise<DashboardSummary> {
    return request<DashboardSummary>('/dashboard') 
  }
}

export const dashboardService = new DashboardService()
