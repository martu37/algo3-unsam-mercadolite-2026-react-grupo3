import { Route, Routes } from 'react-router'
import { Layout } from './components/layout/Layout/Layout'
import { Dashboard } from './pages/Dashboard'
import { PendingOrders } from './pages/PendingOrders'
//import { Shipments } from './pages/Shipments'
import { ShipmentForm } from './pages/ShipmentForm'
import { Carriers } from './pages/Carriers'
import { Shipments } from './pages/Shipments'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="pendientes" element={<PendingOrders />} />
        <Route path="transportistas" element={<Carriers />} />      
        <Route path="envios" element={<Shipments />} />
        <Route path="formularioEnvio" element={<ShipmentForm />} />
      </Route>
    </Routes>
  )
}
