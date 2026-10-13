import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import { NavLink } from 'react-router'
import { Logo } from '../../ui/Logo'
import styles from './Sidebar.module.css'

const SECTIONS = [
  { label: 'Dashboard', path: '/' },
  { label: 'Pendientes', path: '/pendientes' },
  { label: 'Envíos', path: '/envios' },
  { label: 'Transportistas', path: '/transportistas' },
]

export function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      className={styles.drawer}
    >
      <Logo />

      <List component="nav" aria-label="Secciones">
        {SECTIONS.map(({ label, path }) => (
          <ListItemButton
            key={path}
            component={NavLink}
            to={path}
            end={path === '/'}
            className={styles.item}
          >
            <ListItemText primary={label} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  )
}
