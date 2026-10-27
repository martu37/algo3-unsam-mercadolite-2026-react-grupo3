const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:9000'

export async function request<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...init.headers },
    })
  } catch {
    throw new Error('No se pudo conectar con el servidor')
  }

  const body = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(body?.message ?? 'Ocurrió un error inesperado')
  }
  return body as T
}
