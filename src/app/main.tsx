import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HomePage } from '#/pages/home-page'
import { Providers } from './providers'

import '#/styles/main.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Providers>
      <HomePage />
    </Providers>
  </StrictMode>,
)
