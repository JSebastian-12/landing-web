function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`${name} no está definida`)
  }
  return value
}

export const env = {
  /** landing-images-api con el prefijo de versión (`…/api/v1`). */
  API_URL: required('VITE_API_URL', import.meta.env.VITE_API_URL as string | undefined),
}

/** Esta landing es solo de Cayman: el código de `core.companies` que pide a la API. */
export const COMPANY_CODE = 'CY'
