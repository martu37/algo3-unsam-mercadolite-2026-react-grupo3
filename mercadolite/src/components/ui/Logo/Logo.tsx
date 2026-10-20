import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import styles from './Logo.module.css'
import Typography from '@mui/material/Typography'

export function Logo() {
  return (
    <Box className={styles.logo}>
      <Avatar variant="rounded" className={styles.avatar}>
        M
      </Avatar>
      <Typography variant="h6" component="span" className={styles.title}>
        MercadoLite
      </Typography>
    </Box>
  )
}
