import { useQuery } from '@tanstack/react-query'
import { COMPANY_CODE } from '#/lib/env'
import { fetchModels } from './api'

/** Todos los modelos en una llamada: los filtros se aplican en el navegador. */
export function useModels() {
  return useQuery({
    queryKey: ['models', COMPANY_CODE],
    queryFn: ({ signal }) => fetchModels(COMPANY_CODE, signal),
  })
}
