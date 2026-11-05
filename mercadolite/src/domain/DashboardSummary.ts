export type DashboardCounters = {
  pendingOrders: number
  inTransit: number
  deliveredToday: number
  delayed: number
}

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
  counters: DashboardCounters
  delayedShipments: DelayedShipment[]
  upcomingDeliveries: UpcomingDelivery[]
}
