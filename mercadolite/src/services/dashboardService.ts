import type { DashboardSummary } from '../domain/DashboardSummary'
import { withCurrentStatus } from '../mocks/currentStatus'
import { daysBetween, today } from '../mocks/dates'
import { ordersMock } from '../mocks/ordersMock'
import { shipmentsMock } from '../mocks/shipmentsMock'

class DashboardService {
  async getSummary(): Promise<DashboardSummary> {
    const shipments = shipmentsMock.map(withCurrentStatus)
    const inTransit = shipments.filter(
      (shipment) => shipment.status === 'En camino',
    )
    const delayed = shipments.filter(
      (shipment) => shipment.status === 'Demorado',
    )
    
    return {
      pendingOrders: ordersMock.length,
      inTransit: inTransit.length,
      deliveredToday: shipments.filter(
        (shipment) => shipment.deliveredDate === today(),
      ).length,
      delayed: delayed.length,
      delayedShipments: delayed
        .map((shipment) => ({
          trackingNumber: shipment.trackingNumber,
          customer: shipment.customer,
          city: shipment.locality,
          daysDelayed: daysBetween(shipment.estimatedDate, today()),
        }))
        .sort((a, b) => b.daysDelayed - a.daysDelayed),
      upcomingDeliveries: inTransit
        .map((shipment) => ({
          trackingNumber: shipment.trackingNumber,
          customer: shipment.customer,
          city: shipment.locality,
          estimatedDate: shipment.estimatedDate,
        }))
        .sort((a, b) => a.estimatedDate.localeCompare(b.estimatedDate)),
    }
  }
}

export const dashboardService = new DashboardService()
