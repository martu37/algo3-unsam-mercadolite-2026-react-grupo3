export type ShipmentStatus = 
    | 'Preparando'
    | 'Despachado'
    | 'En camino'
    | 'Demorado'
    | 'Entregado'

export type Shipment = {
    id: number
    trackingNumber: string
    customer: string
    address: string
    locality: string
    product: string
    carrierId: number
    status: ShipmentStatus
    estimatedDate: string
}