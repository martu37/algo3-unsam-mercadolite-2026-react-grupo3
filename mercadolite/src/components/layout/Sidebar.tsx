import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import { alpha } from '@mui/material/styles'
import { NavLink } from 'react-router'
import { Logo } from '../ui/Logo'

export const SIDEBAR_WIDTH = 240

const SECCIONES = [
  { nombre: 'Dashboard', ruta: '/' },
  { nombre: 'Pendientes', ruta: '/pendientes' },
  { nombre: 'Envíos', ruta: '/envios' },
  { nombre: 'Transportistas', ruta: '/transportistas' },
]

export function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: SIDEBAR_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': { width: SIDEBAR_WIDTH, boxSizing: 'border-box' },
      }}
    >
      <Logo />

      <List component="nav" aria-label="Secciones">
        {SECCIONES.map(({ nombre, ruta }) => (
          <ListItemButton
            key={ruta}
            component={NavLink}
            to={ruta}
            end={ruta === '/'}
            sx={{
              borderRadius: 1,
              mx: 1,
              '&.active': {
                bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
                color: 'primary.main',
              },
            }}
          >
            <ListItemText primary={nombre} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  )
}
