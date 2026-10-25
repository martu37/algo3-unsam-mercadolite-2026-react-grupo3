export type DelayedShipment = {
  trackingNumber: string
  customer: string
  city: string
  daysDelayed: number
}

export type UpcomingDelivery = {
  trackingNumber: string
  customer: string
  city: string
  estimatedDate: string
}

export type DashboardSummary = {
  pendingOrders: number
  inTransit: number
  deliveredToday: number
  delayed: number
  delayedShipments: DelayedShipment[]
  upcomingDeliveries: UpcomingDelivery[]
}
