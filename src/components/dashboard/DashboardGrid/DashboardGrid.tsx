import type { ReactNode } from 'react'
import styles from './DashboardGrid.module.css'

type DashboardGridProps = {
  columns: 2 | 4
  children: ReactNode
}

export function DashboardGrid({ columns, children }: DashboardGridProps) {
  return (
    <section className={`${styles.grid} ${styles[`columns${columns}`]}`}>
      {children}
    </section>
  )
}
