import type { DashboardSummary } from '../domain/DashboardSummary'

export const MOCK_DASHBOARD_SUMMARY: DashboardSummary = {
  preparing: 18,
  inTransit: 42,
  deliveredToday: 27,
  delayed: 6,
  delayedShipments: [
    { trackingNumber: 'AR-100236', customer: 'Diego Sosa', daysDelayed: 3 },
    { trackingNumber: 'AR-100240', customer: 'Nicolás Herrera', daysDelayed: 5 },
    { trackingNumber: 'AR-100251', customer: 'Brenda Páez', daysDelayed: 2 },
    { trackingNumber: 'AR-100248', customer: 'Marcos Ledesma', daysDelayed: 4 },
    { trackingNumber: 'AR-100244', customer: 'Julián Torres', daysDelayed: 1 },
    { trackingNumber: 'AR-100246', customer: 'Sofía Ramírez', daysDelayed: 1 },
  ],
  upcomingDeliveries: [
    { customer: 'Valentina Díaz', city: 'Mendoza, Mendoza', estimatedDate: '2026-07-08' },
    { customer: 'Camila Acosta', city: 'Neuquén, Neuquén', estimatedDate: '2026-07-09' },
    { customer: 'Lucía Fernández', city: 'Rosario, Santa Fe', estimatedDate: '2026-07-07' },
    { customer: 'Agustina Rojas', city: 'Bahía Blanca, Bs. As.', estimatedDate: '2026-07-07' },
  ],
}