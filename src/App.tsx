import { Route, Routes } from 'react-router'
import { Layout } from './components/layout/Layout/Layout'
import { Carriers } from './pages/Carriers'
import { Dashboard } from './pages/Dashboard'
import { ShipmentFormPage } from './pages/ShipmentFormPage'
import { CarrierFormPage } from './pages/CarrierFormPage'
import { PendingOrders } from './pages/PendingOrders'
import { ShipmentDetail } from './pages/ShipmentDetail'
import { Shipments } from './pages/Shipments'
import { NotFound } from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="pendientes" element={<PendingOrders />} />
        <Route path="envios">
          <Route index element={<Shipments />} />
          <Route path="nuevo" element={<ShipmentFormPage />} />
          <Route path=":id" element={<ShipmentDetail />} />
          <Route path=":id/editar" element={<ShipmentFormPage />} />
        </Route>
        <Route path="transportistas">
          <Route index element={<Carriers />} />
          <Route path="nuevo" element={<CarrierFormPage />} />
          <Route path=":id/editar" element={<CarrierFormPage />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
