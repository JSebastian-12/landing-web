/** Contrato del endpoint público de landing-images-api (`/public/companies/:code/models`). */

export type ArticleCategoryType = 'motorcycle' | 'trike_passenger' | 'trike_cargo'

/** Una tienda que publica el modelo. */
export interface PublicLandingStore {
  warehouseId: number
  name: string
}

export interface PublicLandingModel {
  id: number
  name: string
  category: ArticleCategoryType
  /** URL absoluta de la imagen vigente. */
  imageUrl: string
  updatedAt: string
  stores: PublicLandingStore[]
}

export interface PublicLandingModels {
  company: { code: string, name: string }
  models: PublicLandingModel[]
}

export interface FieldError {
  field: string
  message: string
}

/** El sobre de toda respuesta de la API. */
export type ApiEnvelope<T> =
  | { success: true, data: T }
  | { success: false, error: { code: string, message: string, details: unknown } }
