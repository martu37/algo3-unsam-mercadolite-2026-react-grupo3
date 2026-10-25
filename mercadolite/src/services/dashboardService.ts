import type { DashboardSummary } from '../domain/DashboardSummary'
import { MOCK_DASHBOARD_SUMMARY } from '../mocks/dashboardSummaryMock'

class DashboardService {
  async getSummary(): Promise<DashboardSummary> {
    return structuredClone(MOCK_DASHBOARD_SUMMARY)
  }
}

export const dashboardService = new DashboardService()
