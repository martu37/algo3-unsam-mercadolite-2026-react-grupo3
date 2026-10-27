import { today } from './dates'

export const isBlank = (value: string) => value.trim() === ''

export const isFutureDate = (isoDate: string) => isoDate > today()
