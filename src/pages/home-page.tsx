import type { ArticleCategoryType, PublicLandingStore } from '#/lib/types'
import type { ReactNode } from 'react'
import { useState } from 'react'
import { ModelCarousel } from '#/features/models/components/model-carousel'
import { ModelFilters } from '#/features/models/components/model-filters'
import { useModels } from '#/features/models/hooks'
import { COMPANY_CODE } from '#/lib/env'

export function HomePage() {
  const { data, isPending, error } = useModels()
  const [storeId, setStoreId] = useState<number | null>(null)
  const [category, setCategory] = useState<ArticleCategoryType | null>(null)

  const models = data?.models ?? []
  const filtered = models.filter((m) =>
    (category === null || m.category === category)
    && (storeId === null || m.stores.some((s) => s.warehouseId === storeId)),
  )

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
    body = <Message>No hay modelos para los filtros elegidos.</Message>
  }
  else {
    body = <ModelCarousel key={`${storeId}-${category}`} models={filtered} />
  }

  return (
    <div className="flex h-dvh flex-col">
      <header className="flex items-center justify-between gap-4 border-b border-gray-200 px-4 py-3 sm:px-8">
        <h1 className="text-xl font-bold text-brand-dark sm:text-2xl">
          {data?.company.name ?? 'Cayman'}
        </h1>
        <span className="rounded-full bg-brand px-3 py-1 text-sm font-bold tracking-wide text-white">
          {data?.company.code ?? COMPANY_CODE}
        </span>
      </header>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <main className="min-h-[60vh] flex-1 lg:min-h-0">{body}</main>
        <aside className="border-t border-gray-200 p-4 sm:p-6 lg:w-80 lg:border-t-0 lg:border-l">
          <ModelFilters
            stores={stores}
            storeId={storeId}
            onStoreChange={setStoreId}
            category={category}
            onCategoryChange={setCategory}
          />
        </aside>
      </div>
    </div>
  )
}

function Message({ children }: { children: ReactNode }) {
  return (
    <div className="flex size-full items-center justify-center bg-neutral-950 p-6 text-center text-white/80">
      {children}
    </div>
  )
}
