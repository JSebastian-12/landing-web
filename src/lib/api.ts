import type { ApiEnvelope, FieldError } from './types'
import { env } from './env'

/**
 * Cliente del endpoint público de landing-images-api. No hay sesión: sin
 * token, sin refresh y sin cookies. Solo `GET` contra una API pública.
 */

export type ApiErrorCode = string

export class ApiError extends Error {
  readonly status: number
  readonly code: ApiErrorCode
  readonly details: FieldError[] | null

  constructor(
    status: number,
    code: ApiErrorCode,
    message: string,
    details: FieldError[] | null = null,
  ) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.details = details
  }
}

async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${env.API_URL}${path}`, signal ? { signal } : {})
  } catch (error) {
    // Una query cancelada por TanStack no es un error de red: se relanza tal
    // cual para que la librería la reconozca.
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error
    }
    throw new ApiError(0, 'NETWORK_ERROR', 'No se pudo conectar con el servidor')
  }

  let envelope: ApiEnvelope<T>
  try {
    envelope = (await response.json()) as ApiEnvelope<T>
  } catch {
    throw new ApiError(
      response.status,
      'INTERNAL_SERVER_ERROR',
      'La respuesta del servidor no es válida',
    )
  }

  if (!envelope.success) {
    throw new ApiError(
      response.status,
      envelope.error.code,
      envelope.error.message,
      envelope.error.details as FieldError[] | null,
    )
  }

  return envelope.data
}

export const http = { get }
