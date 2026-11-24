import type { Order } from '../../src/domain/Order'

export const ordersFixture: Order[] = [
  {
    id: 1,
    trackingNumber: 'AR-100260',
    customer: 'Rocío Benítez',
    destination: 'Villa Crespo, CABA',
    address: 'Av. Corrientes 1234',
    product: 'Auriculares inalámbricos',
  },
  {
    id: 2,
    trackingNumber: 'AR-100261',
    customer: 'Emiliano Cabrera',
    destination: 'Godoy Cruz, Mendoza',
    address: 'Av. Cordoba 5678',
    product: 'Cafetera express',
  },
  {
    id: 3,
    trackingNumber: 'AR-100262',
    customer: 'Florencia Ibáñez',
    destination: 'San Isidro, Bs. As.',
    address: 'Av. de la Paz 9101',
    product: 'Zapatillas running',
  },
  {
    id: 4,
    trackingNumber: 'AR-100263',
    customer: 'Gonzalo Ríos',
    destination: 'Rafaela, Santa Fe',
    address: 'Av. Belgrano 1122',
    product: 'Monitor 27"',
  },
  {
    id: 5,
    trackingNumber: 'AR-100264',
    customer: 'Malena Ferreyra',
    destination: 'Posadas, Misiones',
    address: 'Av. San Martín 3344',
    product: 'Set de mate',
  },
  {
    id: 6,
    trackingNumber: 'AR-100265',
    customer: 'Ignacio Peralta',
    destination: 'Río Cuarto, Córdoba',
    address: 'Av. Italia 5566',
    product: 'Teclado mecánico',
  },
]
