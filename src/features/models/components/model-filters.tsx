import type { ArticleCategoryType, PublicLandingStore } from '#/lib/types'
import { X } from 'lucide-react'
import { CATEGORIES } from '#/lib/categories'

interface ModelFiltersProps {
  open: boolean
  onClose: () => void
  stores: PublicLandingStore[]
  storeId: number | null
  onStoreChange: (storeId: number | null) => void
  category: ArticleCategoryType | null
  onCategoryChange: (category: ArticleCategoryType | null) => void
  resultCount: number
}

const chipClass = 'rounded-full border px-3.5 py-2 text-sm transition'
const chipOn = 'border-brand bg-brand text-white'
const chipOff = 'border-white/15 bg-white/5 text-white/85 hover:bg-white/15'

export function ModelFilters({
  open,
  onClose,
  stores,
  storeId,
  onStoreChange,
  category,
  onCategoryChange,
  resultCount,
}: ModelFiltersProps) {
  const categoryOptions = [{ key: null, label: 'Todas' }, ...CATEGORIES]

  return (
    <aside
      id="filtros"
      aria-label="Filtros"
      inert={!open}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
      // Móvil: hoja que sube desde abajo. Escritorio: panel flotante a la derecha.
      className={`absolute z-40 flex flex-col gap-6 border-white/15 bg-neutral-950/55 p-6 text-white shadow-2xl shadow-black/40 backdrop-blur-2xl backdrop-saturate-150 transition duration-300 ease-out motion-reduce:transition-none
        inset-x-0 bottom-0 max-h-[80dvh] overflow-y-auto rounded-t-3xl border-t
        sm:inset-x-auto sm:top-20 sm:right-6 sm:bottom-auto sm:w-88 sm:rounded-3xl sm:border
        ${open ? 'translate-y-0 opacity-100 sm:translate-x-0' : 'pointer-events-none translate-y-full opacity-0 sm:translate-x-8 sm:translate-y-0'}`}
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filtrar modelos</h2>
        <button
          type="button"
          aria-label="Cerrar filtros"
          onClick={onClose}
          className="-mr-2 rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <X className="size-5" />
        </button>
      </div>

      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-2.5 text-sm text-white/60">Categoría</legend>
        <div className="flex flex-wrap gap-2">
          {categoryOptions.map((c) => (
            <button
              key={c.label}
              type="button"
              aria-pressed={category === c.key}
              onClick={() => onCategoryChange(c.key)}
              className={`${chipClass} ${category === c.key ? chipOn : chipOff}`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-2.5 text-sm text-white/60">
        Tienda
        <select
          className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-base text-white transition hover:bg-white/10 [&>option]:bg-neutral-900"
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

      <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-5">
        <button
          type="button"
          disabled={storeId === null && category === null}
          onClick={() => {
            onStoreChange(null)
            onCategoryChange(null)
          }}
          className="text-sm text-white/70 underline-offset-4 transition hover:text-white hover:underline disabled:opacity-40 disabled:hover:no-underline"
        >
          Limpiar
        </button>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-white/90"
        >
          Ver
          {' '}
          {resultCount}
          {' '}
          {resultCount === 1 ? 'modelo' : 'modelos'}
        </button>
      </div>
    </aside>
  )
}
