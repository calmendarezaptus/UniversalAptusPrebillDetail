// Dirección de otra pantalla de Aptus: en onslate, https://<nombre>.onslate.com/ (igual que siempre); con
// VITE_PANTALLAS_BASE (p. ej. https://aptuslegal.app/aptus) apunta a <base>/<nombre>/, que sí se puede incrustar en Books y Creator.
const pantalla = (nombre: string) => {
  const base = ((import.meta.env ? import.meta.env.VITE_PANTALLAS_BASE as string | undefined : '') || '').replace(/\/+$/, '')
  return base ? `${base}/${nombre}/` : `https://${nombre}.onslate.com/`
}
// Función del proyecto Prebills (PrebillsForAptusFinancials): prebill_services.
// Desarrollo usa el proxy de Vite (mismo origen); VITE_API_BASE_URL la reemplaza si se define.
const FALLBACK_API = 'https://prebillsforaptusfinancials-730085095.development.catalystserverless.com/server/prebill_services'
export const API_BASE = import.meta.env.DEV
  ? '/api'
  : (import.meta.env.VITE_API_BASE_URL || FALLBACK_API).replace(/\/$/, '')

// Las dos pantallas del proyecto se abren entre sí con ?organization_id= (y ?prebill_id= en el detalle).
export const LIST_URL = import.meta.env.VITE_LIST_URL || pantalla('universal-aptus-prebills')
export const DETAIL_URL = import.meta.env.VITE_DETAIL_URL || pantalla('universal-aptus-prebilldetail')
export function screenUrl(base: string, params: Record<string, string>) {
  const target = new URL(base, window.location.href)
  for (const [k, v] of Object.entries(params)) if (v) target.searchParams.set(k, v)
  return target.toString()
}

// CFDI de la factura (proyecto CFDI): abre la vista previa de esa factura.
export const CFDI_URL = import.meta.env.VITE_CFDI_URL || pantalla('universal-aptus-cfdi-portimbrar')
