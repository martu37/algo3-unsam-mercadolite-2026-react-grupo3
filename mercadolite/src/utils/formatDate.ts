export const formatDate = (isoDate: string) =>
  isoDate.split('-').reverse().join('/')

export const formatDayMonth = (isoDate: string) =>
  formatDate(isoDate).slice(0, 5)
