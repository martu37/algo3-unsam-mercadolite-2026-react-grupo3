import { AxiosError, type AxiosResponse } from 'axios'
import { getErrorMesagge } from '../src/utils/errorHandling'

describe('error handling tests', () => {
  test('should return error message for TS Errors', () => {
    const error = new Error('test error')
    const errorMessage = getErrorMesagge(error)
    expect(errorMessage).toBe('test error')
  })

  test('should return error message for Axios errors (4xx)', () => {
    const error = new AxiosError(
      'Ya existe un transportista con el nombre OCA',
      'ERR_BAD_REQUEST',
      undefined,
      undefined,
      {
        status: 400,
        data: {
          message: 'Ya existe un transportista con el nombre OCA',
        },
      } as unknown as AxiosResponse,
    )
    error.status = 400
    const errorMessage = getErrorMesagge(error)
    expect(errorMessage).toBe('Ya existe un transportista con el nombre OCA')
  })

  test('should return error message for Axios errors (5xx)', () => {
    const error = new AxiosError(
      'Index out of bounds',
      'ERR_BAD_REQUEST',
      undefined,
      undefined,
      {
        status: 500,
        data: {
          message: 'Index out of bounds',
        },
      } as unknown as AxiosResponse,
    )
    error.status = 500
    const errorMessage = getErrorMesagge(error)
    expect(errorMessage).toBe(
      'Ocurrió un error al conectarse al backend. Consulte al administrador del sistema',
    )
  })

  test('should handle non-Error objects', () => {
    const errorMessage = getErrorMesagge('some string error')
    expect(errorMessage).toBe(
      'Ocurrió un error. Consulte al administrador del sistema',
    )
  })

  test('should return default message for AxiosError without response', () => {
    const error = new AxiosError('Error', 'ERR_BAD_REQUEST')
    const errorMessage = getErrorMesagge(error)
    expect(errorMessage).toBe(
      'Ocurrió un error al conectarse al backend. Consulte al administrador del sistema',
    )
  })

  test('should return error message for 4xx without backend message', () => {
    const error = new AxiosError(
      'Custom error message',
      'ERR_BAD_REQUEST',
      undefined,
      undefined,
      { status: 400, data: {} } as unknown as AxiosResponse,
    )
    error.status = 400
    const errorMessage = getErrorMesagge(error)
    expect(errorMessage).toBe('Custom error message')
  })
})
