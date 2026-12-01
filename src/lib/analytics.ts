/**
 * Analytics event layer. Pushes to window.dataLayer so a GTM container can pick
 * events up later. No personal data (names, emails, phones) is ever pushed.
 * See CONVERSION_STRATEGY.md section 4.
 */

export type EventName =
  | 'generate_lead'
  | 'quote_request_metal_wall_panels'
  | 'quote_request_insulated_metal_panels'
  | 'quote_request_metal_roofing'
  | 'quote_request_snow_guards'
  | 'quote_request_metal_building_supplies'
  | 'quote_request_general'
  | 'contact_general'
  | 'quote_form_start'
  | 'quote_form_step'
  | 'quote_form_error'
  | 'file_upload_added'
  | 'cta_click'
  | 'phone_click'
  | 'email_click'
  | 'spec_download'
  | 'mega_menu_open'
  | 'nav_click'

export type EventParams = Record<string, string | number | boolean | undefined>

export interface LoggedEvent {
  event: EventName
  params: EventParams
  at: string
}

declare global {
  interface Window {
    dataLayer: Array<Record<string, unknown>>
  }
}

type Listener = (events: LoggedEvent[]) => void
const log: LoggedEvent[] = []
const listeners = new Set<Listener>()

export const track = (event: EventName, params: EventParams = {}) => {
  window.dataLayer = window.dataLayer || []
  const entry: LoggedEvent = {
    event,
    params: { page_path: window.location.pathname, ...params },
    at: new Date().toISOString(),
  }
  window.dataLayer.push({ event, ...entry.params })
  log.push(entry)
  listeners.forEach((l) => l([...log]))
  if (import.meta.env.DEV) console.info('[dataLayer]', event, entry.params)
}

export const subscribeToEvents = (listener: Listener) => {
  listeners.add(listener)
  listener([...log])
  return () => {
    listeners.delete(listener)
  }
}
