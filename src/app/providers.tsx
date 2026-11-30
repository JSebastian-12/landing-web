import type { ReactNode } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ApiError } from '#/lib/api'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Un error de la API (404, 400) no se arregla reintentando; uno de red o
      // un 5xx sí puede.
      retry: (failureCount, error) => {
        if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
          return false
        }
        return failureCount < 2
      },
      refetchOnWindowFocus: false,
      // La API ya cachea 60 s del lado del navegador y 5 min en memoria.
      staleTime: 5 * 60_000,
    },
  },
})

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}
