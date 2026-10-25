import { useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import { DashboardGrid } from '../components/dashboard/DashboardGrid/DashboardGrid'
import { StatCard } from '../components/dashboard/StatCard/StatCard'
import { PageTitle } from '../components/ui/PageTitle/PageTitle'
import { SectionCard } from '../components/ui/SectionCard/SectionCard'
import type { DashboardSummary } from '../domain/DashboardSummary'
import { dashboardService } from '../services/dashboardService'

const MAX_LIST_ITEMS = 4

const formatDate = (isoDate: string) => isoDate.split('-').reverse().join('/')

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
            <StatCard label="En preparación" value={summary.preparing} />
            <StatCard label="En camino" value={summary.inTransit} />
            <StatCard label="Entregados hoy" value={summary.deliveredToday} />
            <StatCard label="Demorados" value={summary.delayed} />
          </DashboardGrid>

          <DashboardGrid columns={2}>
            <SectionCard title="Envíos demorados">
              <List>
                {summary.delayedShipments
                  .slice(0, MAX_LIST_ITEMS)
                  .map((shipment) => (
                    <ListItem disableGutters key={shipment.trackingNumber}>
                      <ListItemText
                        primary={`${shipment.trackingNumber} - ${shipment.customer}`}
                        secondary={`${shipment.daysDelayed} días de demora`}
                      />
                    </ListItem>
                  ))}
              </List>
            </SectionCard>

            <SectionCard title="Próximas entregas">
              <List>
                {summary.upcomingDeliveries
                  .slice(0, MAX_LIST_ITEMS)
                  .map((delivery) => (
                    <ListItem
                      disableGutters
                      key={`${delivery.customer}-${delivery.estimatedDate}`}
                    >
                      <ListItemText
                        primary={`${delivery.customer} - ${delivery.city}`}
                        secondary={formatDate(delivery.estimatedDate)}
                      />
                    </ListItem>
                  ))}
              </List>
            </SectionCard>
          </DashboardGrid>
        </>
      )}
    </>
  )
}
