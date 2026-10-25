import { useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'
import List from '@mui/material/List'
import { DashboardGrid } from '../components/dashboard/DashboardGrid/DashboardGrid'
import { ShipmentListItem } from '../components/dashboard/ShipmentListItem/ShipmentListItem'
import { StatCard } from '../components/dashboard/StatCard/StatCard'
import { PageTitle } from '../components/ui/PageTitle/PageTitle'
import { SectionCard } from '../components/ui/SectionCard/SectionCard'
import type { DashboardSummary } from '../domain/DashboardSummary'
import { dashboardService } from '../services/dashboardService'
import { formatDayMonth } from '../utils/formatDate'

const MAX_LIST_ITEMS = 4

const formatDays = (days: number) => `${days} ${days === 1 ? 'día' : 'días'}`

export function Dashboard() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    dashboardService
      .getSummary()
      .then(setSummary)
      .catch(() => setError(true))
  }, [])

  return (
    <>
      <PageTitle>Resumen</PageTitle>

      {error && <Alert severity="error">No se pudo cargar el resumen</Alert>}

      {summary && (
        <>
          <DashboardGrid columns={4}>
            <StatCard
              label="Pendientes de envío"
              value={summary.pendingOrders}
            />
            <StatCard label="En camino" value={summary.inTransit} />
            <StatCard label="Entregados hoy" value={summary.deliveredToday} />
            <StatCard label="Demorados" value={summary.delayed} alert />
          </DashboardGrid>

          <DashboardGrid columns={2}>
            <SectionCard title="Envíos demorados" disablePadding>
              <List disablePadding>
                {summary.delayedShipments
                  .slice(0, MAX_LIST_ITEMS)
                  .map((shipment) => (
                    <ShipmentListItem
                      key={shipment.trackingNumber}
                      trackingNumber={shipment.trackingNumber}
                      customer={shipment.customer}
                      city={shipment.city}
                      detail={formatDays(shipment.daysDelayed)}
                      alert
                    />
                  ))}
              </List>
            </SectionCard>

            <SectionCard title="Próximas entregas" disablePadding>
              <List disablePadding>
                {summary.upcomingDeliveries
                  .slice(0, MAX_LIST_ITEMS)
                  .map((delivery) => (
                    <ShipmentListItem
                      key={delivery.trackingNumber}
                      trackingNumber={delivery.trackingNumber}
                      customer={delivery.customer}
                      city={delivery.city}
                      detail={formatDayMonth(delivery.estimatedDate)}
                    />
                  ))}
              </List>
            </SectionCard>
          </DashboardGrid>
        </>
      )}
    </>
  )
}
