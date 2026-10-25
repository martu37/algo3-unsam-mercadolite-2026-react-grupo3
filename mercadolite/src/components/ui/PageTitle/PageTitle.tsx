import type { ReactNode } from 'react'
import Typography from '@mui/material/Typography'
import styles from './PageTitle.module.css'

type PageTitleProps = {
  children: ReactNode
}

export function PageTitle({ children }: PageTitleProps) {
  return (
    <Typography variant="h5" component="h1" className={styles.title}>
      {children}
    </Typography>
  )
}
