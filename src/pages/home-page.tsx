import type { ArticleCategoryType, PublicLandingStore } from '#/lib/types'
import type { ReactNode } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { ModelCarousel } from '#/features/models/components/model-carousel'
import { ModelFilters } from '#/features/models/components/model-filters'
import { useModels } from '#/features/models/hooks'
import { COMPANY_LABEL } from '#/lib/env'

export function HomePage() {
  const { data, isPending, error } = useModels()
  const [storeId, setStoreId] = useState<number | null>(null)
  const [category, setCategory] = useState<ArticleCategoryType | null>(null)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const models = data?.models ?? []
  const filtered = models.filter((m) =>
    (category === null || m.category === category)
    && (storeId === null || m.stores.some((s) => s.warehouseId === storeId)),
  )
  const activeFilters = Number(storeId !== null) + Number(category !== null)

  // Las tiendas que aparecen en algún modelo, sin repetir y por nombre.
  const storesById = new Map<number, PublicLandingStore>()
  for (const m of models) {
    for (const s of m.stores) storesById.set(s.warehouseId, s)
  }
  const stores = [...storesById.values()].sort((a, b) => a.name.localeCompare(b.name, 'es'))

  let body
  if (isPending) {
    body = <Message>Cargando modelos…</Message>
  }
  else if (error) {
    body = <Message>{error.message}</Message>
  }
  else if (filtered.length === 0) {
    body = <Message>No hay modelos con estos filtros. Prueba con otra tienda o categoría.</Message>
  }
  else {
    body = <ModelCarousel key={`${storeId}-${category}`} models={filtered} />
  }

  return (
    <div className="relative h-dvh overflow-hidden bg-black text-white">
      <main className="size-full">{body}</main>

      {/* Sobre la imagen: sin fondo propio, solo un degradado para que se lea. */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-center bg-linear-to-b from-black/50 to-transparent px-4 pt-5 pb-16 sm:pt-7">
        <img
          src={`${import.meta.env.BASE_URL}isologo.svg`}
          alt={COMPANY_LABEL}
          className="h-9 w-auto brightness-0 invert drop-shadow-[0_2px_8px_rgb(0_0_0/0.45)] sm:h-11"
        />
      </header>

      <button
        type="button"
        aria-expanded={filtersOpen}
        aria-controls="filtros"
        onClick={() => setFiltersOpen((open) => !open)}
        className="absolute top-4 right-4 z-30 flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium shadow-lg shadow-black/20 backdrop-blur-md transition hover:bg-white/20 sm:top-6 sm:right-6"
      >
        <SlidersHorizontal className="size-4" aria-hidden />
        <span className="max-sm:sr-only">Filtros</span>
        {activeFilters > 0 && (
          <span className="grid size-5 place-items-center rounded-full bg-brand text-xs font-semibold">
            {activeFilters}
          </span>
        )}
      </button>

      <ModelFilters
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        stores={stores}
        storeId={storeId}
        onStoreChange={setStoreId}
        category={category}
        onCategoryChange={setCategory}
        resultCount={filtered.length}
      />
    </div>
  )
}

function Message({ children }: { children: ReactNode }) {
  return (
    <div className="flex size-full items-center justify-center bg-[radial-gradient(ellipse_at_center,var(--color-brand-dark)_0%,black_70%)] p-6 text-center text-lg text-white/80">
      <p className="max-w-sm text-balance">{children}</p>
    </div>
  )
}
