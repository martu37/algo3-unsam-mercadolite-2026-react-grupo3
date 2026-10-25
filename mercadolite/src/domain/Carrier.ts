export type CarrierStatus = 'Activo' | 'Inactivo'

export type Carrier = {
  id: number
  name: string
  phone: string
  coverage: string
  status: CarrierStatus
}

export type CarrierData = Omit<Carrier, 'id'>
