import { toIsoDate } from '../utils/dates'

export { today } from '../utils/dates'

const MS_PER_DAY = 24 * 60 * 60 * 1000

export function daysFromToday(days: number): string {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return toIsoDate(date)
}

export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(to) - Date.parse(from)) / MS_PER_DAY)
}
