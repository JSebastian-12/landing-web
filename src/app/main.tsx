import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HomePage } from '#/pages/home-page'
import { Providers } from './providers'

import { initMetaPixel } from '#/lib/meta-pixel'
import '#/styles/main.css'

initMetaPixel()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Providers>
      <HomePage />
    </Providers>
  </StrictMode>,
)
