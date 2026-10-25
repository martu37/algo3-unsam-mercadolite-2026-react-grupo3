import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Typography from '@mui/material/Typography'
import styles from './ShipmentListItem.module.css'

type ShipmentListItemProps = {
  trackingNumber: string
  customer: string
  city: string
  detail: string
  alert?: boolean
}

export function ShipmentListItem({
  trackingNumber,
  customer,
  city,
  detail,
  alert = false,
}: ShipmentListItemProps) {
  return (
    <ListItem
      divider
      className={styles.item}
      secondaryAction={
        <Typography
          variant="body2"
          className={alert ? `${styles.detail} ${styles.alert}` : styles.detail}
        >
          {detail}
        </Typography>
      }
    >
      <ListItemText
        primary={trackingNumber}
        secondary={`${customer} · ${city}`}
        slotProps={{ primary: { className: styles.trackingNumber } }}
      />
    </ListItem>
  )
}
