import { today } from './dates'

export const isFutureDate = (isoDate: string) => isoDate > today()
