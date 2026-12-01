function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`${name} no está definida`)
  }
  return value
}

export const env = {
  /** landing-images-api con el prefijo de versión (`…/api/v1`). */
  API_URL: required('VITE_API_URL', import.meta.env.VITE_API_URL as string | undefined),
}

/** Cada despliegue (dominio) es de una empresa: `CY` Cayman SAC, `CC` Corporación Cayman. */
export const COMPANY_CODE = required('VITE_COMPANY_CODE', import.meta.env.VITE_COMPANY_CODE as string | undefined)

/** Cómo se nombra la empresa en la página y en el mensaje de WhatsApp. */
export const COMPANY_LABEL = required('VITE_COMPANY_LABEL', import.meta.env.VITE_COMPANY_LABEL as string | undefined)

/** Mismo número para las dos empresas, sin `+` ni espacios (formato de wa.me). */
const WHATSAPP_NUMBER = '51989260098'

export function whatsappUrl(modelName: string): string {
  const text = `Hola, vengo de la landing de ${COMPANY_LABEL}. Quiero más información sobre la ${modelName}.`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}
