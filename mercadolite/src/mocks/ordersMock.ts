import type { Order } from '../domain/Order'

export const ordersMock: Order[] = [
  { id: 1, trackingNumber: 'AR-100260', customer: 'Rocío Benítez', destination: 'Villa Crespo, CABA', product: 'Auriculares inalámbricos' },
  { id: 2, trackingNumber: 'AR-100261', customer: 'Emiliano Cabrera', destination: 'Godoy Cruz, Mendoza', product: 'Cafetera express' },
  { id: 3, trackingNumber: 'AR-100262', customer: 'Florencia Ibáñez', destination: 'San Isidro, Bs. As.', product: 'Zapatillas running' },
  { id: 4, trackingNumber: 'AR-100263', customer: 'Gonzalo Ríos', destination: 'Rafaela, Santa Fe', product: 'Monitor 27"' },
  { id: 5, trackingNumber: 'AR-100264', customer: 'Malena Ferreyra', destination: 'Posadas, Misiones', product: 'Set de mate' },
  { id: 6, trackingNumber: 'AR-100265', customer: 'Ignacio Peralta', destination: 'Río Cuarto, Córdoba', product: 'Teclado mecánico' },
]

export function removeOrder(id: number) {
  const index = ordersMock.findIndex((order) => order.id === id)
  if (index !== -1) ordersMock.splice(index, 1)
}