import type { PublicLandingModels } from '#/lib/types'
import { http } from '#/lib/api'

export async function fetchModels(companyCode: string, signal?: AbortSignal): Promise<PublicLandingModels> {
  const data = await http.get<PublicLandingModels>(
    `/public/companies/${encodeURIComponent(companyCode)}/models`,
    signal,
  )
  // La API desplegada aún no manda `stores`; sin esto la página se cae en blanco.
  return { ...data, models: data.models.map((m) => ({ ...m, stores: m.stores ?? [] })) }
}
