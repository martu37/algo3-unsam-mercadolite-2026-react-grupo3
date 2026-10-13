import { Route, Routes } from 'react-router'
import { Layout } from './components/layout/Layout'
import { Dashboard } from './pages/Dashboard'
import { Pendientes } from './pages/Pendientes'
import { Envios } from './pages/Envios'
import { Transportistas } from './pages/Transportistas'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="pendientes" element={<Pendientes />} />
        <Route path="envios" element={<Envios />} />
        <Route path="transportistas" element={<Transportistas />} />
      </Route>
    </Routes>
  )
}
