export type DelayedShipment = {
  trackingNumber: string
  customer: string
  daysDelayed: number
}

export type UpcomingDelivery = {
  customer: string
  city: string
  estimatedDate: string
}

export type DashboardSummary = {
  preparing: number
  inTransit: number
  deliveredToday: number
  delayed: number
  delayedShipments: DelayedShipment[]
  upcomingDeliveries: UpcomingDelivery[]
}