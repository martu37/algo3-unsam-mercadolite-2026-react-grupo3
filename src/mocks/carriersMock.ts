import { Carrier } from '../domain/Carrier'

export const carriersMock: Carrier[] = [
  { id: 1, 
    name: 'Andreani', 
    phone: '0810-122-1112', 
    coverage: 'Nacional', 
    status: 'ACTIVE', 
    statusDescription: 'Activo' 
  },
  {
    id: 2,
    name: 'OCA',
    phone: '0810-999-6222',
    coverage: 'Nacional',
    status: 'ACTIVE',
    statusDescription: 'Activo',
  },
  {
    id: 3,
    name: 'Correo Argentino',
    phone: '0800-267-7287',
    coverage: 'Nacional',
    status: 'ACTIVE',
    statusDescription: 'Activo',
  },
  {
    id: 4,
    name: 'Urbano',
    phone: '011-4000-1000',
    coverage: 'AMBA y Litoral',
    status: 'ACTIVE',
    statusDescription: 'Activo',
  },
  {
    id: 5,
    name: 'Cruz del Sur',
    phone: '0810-222-2789',
    coverage: 'Patagonia',
    status: 'INACTIVE',
    statusDescription: 'Inactivo',
  },
].map((json) => Carrier.fromJson(json))
