import Typography from '@mui/material/Typography'
import { SectionCard } from '../../ui/SectionCard/SectionCard'
import styles from './StatCard.module.css'

type StatCardProps = {
  label: string
  value: number
}

export function StatCard({ label, value }: StatCardProps) {
  return (
    <SectionCard title={label}>
      <Typography variant="h4" component="p" className={styles.value}>
        {value}
      </Typography>
    </SectionCard>
  )
}
