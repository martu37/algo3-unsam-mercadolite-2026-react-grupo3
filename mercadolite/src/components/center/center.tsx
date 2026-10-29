import Box from '@mui/material/Box'
import type { ReactNode } from 'react'
import styles from './Center.module.css'

type CenterProps = {
    children: ReactNode
    fullHeight?: boolean
}

export function Center({ children, fullHeight = false }: CenterProps) {
    return (
        <Box className={`${styles.center} ${fullHeight ? styles.fullHeight : ''}`.trim()}>
            {children}
        </Box>
    )
}