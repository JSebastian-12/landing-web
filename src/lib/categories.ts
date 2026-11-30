import type { ArticleCategoryType } from './types'

interface CategoryInfo {
  key: ArticleCategoryType
  /** Lo que va en `?categoria=`: legible, porque es una URL pública. */
  param: string
  /** Título de la pestaña y de la sección. */
  label: string
  /** En singular, para la tarjeta y el detalle. */
  singular: string
}

/** En el orden en que se muestran. */
export const CATEGORIES: CategoryInfo[] = [
  {
    key: 'motorcycle',
    param: 'motos',
    label: 'Motos',
    singular: 'Moto',
  },
  {
    key: 'trike_passenger',
    param: 'trimotos-pasajeros',
    label: 'Trimotos de pasajeros',
    singular: 'Trimoto de pasajeros',
  },
  {
    key: 'trike_cargo',
    param: 'trimotos-carga',
    label: 'Trimotos de carga',
    singular: 'Trimoto de carga',
  },
]

export function categoryOf(key: ArticleCategoryType): CategoryInfo {
  // `CATEGORIES` cubre las tres claves del enum: el `!` no puede fallar.
  return CATEGORIES.find((category) => category.key === key)!
}

export function categoryFromParam(param: string | null): CategoryInfo | null {
  return CATEGORIES.find((category) => category.param === param) ?? null
}
