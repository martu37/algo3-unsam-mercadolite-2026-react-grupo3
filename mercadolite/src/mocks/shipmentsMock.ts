import type { Shipment } from '../domain/Shipment'
import { daysFromToday } from './dates'

const inTransit = (estimatedIn: number) => ({
  status: 'En camino' as const,
  estimatedDate: daysFromToday(estimatedIn),
  deliveredDate: null,
})

const delivered = (deliveredAgo: number) => ({
  status: 'Entregado' as const,
  estimatedDate: daysFromToday(-deliveredAgo),
  deliveredDate: daysFromToday(-deliveredAgo),
})

export const shipmentsMock: Shipment[] = [
  { id: 1, trackingNumber: 'AR-100234', customer: 'Martín Gutiérrez', address: 'Av. Santa Fe 3250', locality: 'Palermo, CABA', product: 'Notebook 14"', carrierId: 1, ...inTransit(2) },
  { id: 2, trackingNumber: 'AR-100235', customer: 'Lucía Fernández', address: 'Bv. Oroño 1450', locality: 'Rosario, Santa Fe', product: 'Silla de oficina', carrierId: 2, ...inTransit(1) },
  { id: 3, trackingNumber: 'AR-100236', customer: 'Diego Sosa', address: 'Av. Colón 980', locality: 'Córdoba, Córdoba', product: 'Smart TV 50"', carrierId: 3, ...inTransit(-3) },
  { id: 4, trackingNumber: 'AR-100237', customer: 'Sofía Ramírez', address: 'Calle 7 1120', locality: 'La Plata, Bs. As.', product: 'Licuadora', carrierId: 1, ...delivered(2) },
  { id: 5, trackingNumber: 'AR-100238', customer: 'Julián Torres', address: 'Av. Colón 2345', locality: 'Mar del Plata, Bs. As.', product: 'Bicicleta rodado 29', carrierId: 2, ...delivered(0) },
  { id: 6, trackingNumber: 'AR-100239', customer: 'Valentina Díaz', address: 'Av. San Martín 760', locality: 'Mendoza, Mendoza', product: 'Cafetera de filtro', carrierId: 1, ...inTransit(3) },
  { id: 7, trackingNumber: 'AR-100240', customer: 'Nicolás Herrera', address: 'Av. Mate de Luna 2100', locality: 'S. M. de Tucumán, Tucumán', product: 'Heladera no frost', carrierId: 3, ...inTransit(-5) },
  { id: 8, trackingNumber: 'AR-100241', customer: 'Camila Acosta', address: 'Av. Argentina 455', locality: 'Neuquén, Neuquén', product: 'Campera de invierno', carrierId: 4, ...inTransit(4) },
  { id: 9, trackingNumber: 'AR-100242', customer: 'Tomás Medina', address: 'Belgrano 1320', locality: 'Salta, Salta', product: 'Parlante bluetooth', carrierId: 2, ...delivered(1) },
  { id: 10, trackingNumber: 'AR-100243', customer: 'Agustina Rojas', address: 'Alem 870', locality: 'Bahía Blanca, Bs. As.', product: 'Aspiradora robot', carrierId: 4, ...inTransit(1) },
  { id: 11, trackingNumber: 'AR-100244', customer: 'Julián Pereyra', address: 'San Martín 1540', locality: 'Santa Fe, Santa Fe', product: 'Mochila urbana', carrierId: 1, ...inTransit(-1) },
  { id: 12, trackingNumber: 'AR-100245', customer: 'Paula Giménez', address: 'Av. Roca 610', locality: 'Corrientes, Corrientes', product: 'Microondas', carrierId: 3, ...delivered(3) },
  { id: 13, trackingNumber: 'AR-100246', customer: 'Sofía Ledesma', address: 'Mitre 290', locality: 'San Juan, San Juan', product: 'Juego de sábanas', carrierId: 2, ...inTransit(-1) },
  { id: 14, trackingNumber: 'AR-100247', customer: 'Lautaro Vega', address: 'Av. Perón 1900', locality: 'Resistencia, Chaco', product: 'Auriculares gamer', carrierId: 4, ...inTransit(6) },
]
