import type { ReactNode } from 'react'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import styles from './SectionCard.module.css'

type SectionCardProps = {
  title?: string
  actions?: ReactNode
  children: ReactNode
}

export function SectionCard({ title, actions, children }: SectionCardProps) {
  return (
    <Paper className={styles.card}>
      {(title || actions) && (
        <header className={styles.header}>
          {title && (
            <Typography variant="h6" component="h2">
              {title}
            </Typography>
          )}
          {actions}
        </header>
      )}
      {children}
    </Paper>
  )
}
