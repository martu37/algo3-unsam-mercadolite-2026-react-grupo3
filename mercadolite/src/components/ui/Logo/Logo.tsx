import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import styles from './Logo.module.css'

export function Logo() {
  return (
    <Box className={styles.logo}>
      <Avatar variant="rounded" className={styles.avatar}>
        M
      </Avatar>
      <h3>MercadoLite</h3>
    </Box>
  )
}
