import Typography from '@mui/material/Typography'
import { SectionCard } from '../../ui/SectionCard/SectionCard'
import styles from './StatCard.module.css'

type StatCardProps = {
  label: string
  value: number
  alert?: boolean
}

export function StatCard({ label, value, alert = false }: StatCardProps) {
  return (
    <SectionCard>
      <Typography
        variant="h4"
        component="p"
        className={alert ? `${styles.value} ${styles.alert}` : styles.value}
      >
        {value}
      </Typography>
      <Typography variant="body2" className={styles.label}>
        {label}
      </Typography>
    </SectionCard>
  )
}
