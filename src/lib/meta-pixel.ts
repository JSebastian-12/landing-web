import { COMPANY_CODE } from './env'

/** Un pixel por empresa (uno en cada `.env`). Vacío = sin pixel, p. ej. en desarrollo. */
const PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID as string | undefined

type Fbq = ((...args: unknown[]) => void) & { queue?: unknown[][], callMethod?: (...args: unknown[]) => void, loaded?: boolean, version?: string, push?: unknown }

declare global {
  interface Window { fbq?: Fbq, _fbq?: Fbq }
}

/** El snippet oficial de Meta, sin el `<noscript>`: esta landing no funciona sin JS. */
export function initMetaPixel() {
  if (!PIXEL_ID || window.fbq) {
    return
  }
  const fbq: Fbq = (...args) => {
    if (fbq.callMethod) fbq.callMethod(...args)
    else fbq.queue!.push(args)
  }
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = '2.0'
  fbq.queue = []
  window.fbq = fbq
  window._fbq = fbq

  const script = document.createElement('script')
  script.async = true
  script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.append(script)

  fbq('init', PIXEL_ID)
  fbq('track', 'PageView')
}

/** La conversión de esta landing: el clic que abre WhatsApp. */
export function trackWhatsappClick(modelName: string) {
  window.fbq?.('track', 'Contact', { content_name: modelName, company: COMPANY_CODE })
}
