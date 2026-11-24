import { AxiosError } from 'axios'

const DEFAULT_ERROR_MESSAGE =
  'Ocurrió un error. Consulte al administrador del sistema'
const SERVER_ERROR_MESSAGE =
  'No pudimos comunicarnos con el servidor. Intentá de nuevo en unos minutos.'

export const getErrorMessage = (error: unknown) => {
  console.error(error)
  let errorMessage = DEFAULT_ERROR_MESSAGE

  if (error instanceof Error) {
    errorMessage = error.message || DEFAULT_ERROR_MESSAGE
  }
  if (error instanceof AxiosError) {
    const status = error.response?.status ?? error.status ?? 0
    const backendMessage = (
      error.response?.data as { message?: string } | null | undefined
    )?.message

    errorMessage =
      status >= 400 && status < 500
        ? (backendMessage ?? errorMessage)
        : SERVER_ERROR_MESSAGE
  }
  return errorMessage
}
