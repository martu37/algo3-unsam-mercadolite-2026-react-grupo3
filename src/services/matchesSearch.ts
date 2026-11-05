const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()

export function matchesSearch(
  item: { trackingNumber: string; customer: string },
  search: string,
): boolean {
  const term = normalize(search)
  return (
    normalize(item.trackingNumber).includes(term) ||
    normalize(item.customer).includes(term)
  )
}
