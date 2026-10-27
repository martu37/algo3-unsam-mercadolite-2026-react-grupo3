export const toIsoDate = (date: Date) => date.toLocaleDateString('en-CA')

export const today = () => toIsoDate(new Date())

export const formatDate = (isoDate: string) =>
  isoDate.split('-').reverse().join('/')

export const formatDayMonth = (isoDate: string) =>
  formatDate(isoDate).slice(0, 5)
