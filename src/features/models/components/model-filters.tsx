import type { ArticleCategoryType, PublicLandingStore } from '#/lib/types'
import { CATEGORIES } from '#/lib/categories'

interface ModelFiltersProps {
  stores: PublicLandingStore[]
  storeId: number | null
  onStoreChange: (storeId: number | null) => void
  category: ArticleCategoryType | null
  onCategoryChange: (category: ArticleCategoryType | null) => void
}

const selectClass = 'w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-brand'

export function ModelFilters({
  stores,
  storeId,
  onStoreChange,
  category,
  onCategoryChange,
}: ModelFiltersProps) {
  return (
    <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
      <h2 className="text-lg font-semibold text-gray-900">Filtrar modelos</h2>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-700">
        Tienda
        <select
          className={selectClass}
          value={storeId ?? ''}
          onChange={(e) => onStoreChange(e.target.value ? Number(e.target.value) : null)}
        >
          <option value="">Todas las tiendas</option>
          {stores.map((store) => (
            <option key={store.warehouseId} value={store.warehouseId}>
              {store.name}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-700">
        Categoría
        <select
          className={selectClass}
          value={category ?? ''}
          onChange={(e) => onCategoryChange((e.target.value || null) as ArticleCategoryType | null)}
        >
          <option value="">Todas las categorías</option>
          {CATEGORIES.map((c) => (
            <option key={c.key} value={c.key}>
              {c.label}
            </option>
          ))}
        </select>
      </label>
    </form>
  )
}
