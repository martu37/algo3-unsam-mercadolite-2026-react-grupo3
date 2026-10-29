import { Route, Routes } from 'react-router'
import { Layout } from './components/layout/Layout/Layout'
import { Carriers } from './pages/Carriers'
import { Dashboard } from './pages/Dashboard'
import { ShipmentFormPage } from './pages/ShipmentFormPage'
import { CarrierFormPage } from './pages/CarrierFormPage'
import { PendingOrders } from './pages/PendingOrders'
import { ShipmentDetail } from './pages/ShipmentDetail'
import { Shipments } from './pages/Shipments'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="pendientes" element={<PendingOrders />} />
        <Route path="envios" element={<Shipments />} />
        <Route path="envios/nuevo" element={<ShipmentFormPage />} />
        <Route path="envios/:id" element={<ShipmentDetail />} />
        <Route path="envios/:id/editar" element={<ShipmentFormPage />} />
        <Route path="transportistas" element={<Carriers />} />
        <Route path="transportistas/nuevo" element={<CarrierFormPage />} />
        <Route path="transportistas/:id/editar" element={<CarrierFormPage />} />
      </Route>
    </Routes>
  )
}
