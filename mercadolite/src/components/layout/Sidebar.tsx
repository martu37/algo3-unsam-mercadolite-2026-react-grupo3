import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import { Logo } from '../ui/Logo'


export const SIDEBAR_WIDTH = 240

const SECCIONES = ['Dashboard', 'Pendientes', 'Envíos', 'Transportistas']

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
        
      <Logo/>

      <List component="nav" aria-label="Secciones">
        {SECCIONES.map((seccion) => (
          <ListItemButton key={seccion}>
            <ListItemText primary={seccion} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  )
}
