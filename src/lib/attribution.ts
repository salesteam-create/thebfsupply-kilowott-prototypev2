/**
 * Lead attribution capture. See CONVERSION_STRATEGY.md section 4.
 *
 * - last_touch: captured once per browser session (sessionStorage).
 * - first_touch: captured on the first ever visit (localStorage, 90 days).
 *   In production this must only be written after analytics consent.
 */

export interface Touch {
  landing_page: string
  referrer: string
  utm_source: string
  utm_medium: string
  utm_campaign: string
  utm_term: string
  utm_content: string
  gclid: string
  msclkid: string
  fbclid: string
  traffic_source: string
  traffic_medium: string
  captured_at: string
}

export interface Attribution {
  first_touch: Touch
  last_touch: Touch
}

const SESSION_KEY = 'bfs_last_touch'
const FIRST_KEY = 'bfs_first_touch'
const FIRST_TTL_MS = 90 * 24 * 60 * 60 * 1000

const SEARCH_ENGINES = ['google.', 'bing.', 'yahoo.', 'duckduckgo.', 'ecosia.', 'baidu.', 'yandex.']
const AI_ASSISTANTS = [
  'chatgpt.com',
  'chat.openai.com',
  'perplexity.ai',
  'gemini.google.com',
  'copilot.microsoft.com',
  'claude.ai',
]
const SOCIAL = ['linkedin.', 'facebook.', 'instagram.', 'x.com', 'twitter.', 'youtube.']

const clean = (value: string | null, max = 200) => (value ?? '').trim().slice(0, max)

const hostOf = (url: string): string => {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

/** Derive source / medium using the rules in CONVERSION_STRATEGY.md. */
export const classifySource = (
  params: Pick<Touch, 'utm_source' | 'utm_medium' | 'gclid' | 'msclkid'>,
  referrer: string,
  ownHost: string,
): { source: string; medium: string } => {
  if (params.utm_source || params.utm_medium) {
    return { source: params.utm_source || '(not set)', medium: params.utm_medium || '(not set)' }
  }
  if (params.gclid) return { source: 'google', medium: 'cpc' }
  if (params.msclkid) return { source: 'bing', medium: 'cpc' }

  const host = hostOf(referrer)
  if (!host || host === ownHost) return { source: '(direct)', medium: '(none)' }
  if (AI_ASSISTANTS.some((d) => host === d || host.endsWith(`.${d}`))) return { source: host, medium: 'ai_referral' }
  const engine = SEARCH_ENGINES.find((e) => host.includes(e))
  if (engine) return { source: engine.replace('.', ''), medium: 'organic' }
  if (SOCIAL.some((s) => host.includes(s))) return { source: host, medium: 'social' }
  return { source: host, medium: 'referral' }
}

const buildTouch = (): Touch => {
  const url = new URL(window.location.href)
  const p = url.searchParams
  const base = {
    utm_source: clean(p.get('utm_source')),
    utm_medium: clean(p.get('utm_medium')),
    utm_campaign: clean(p.get('utm_campaign')),
    utm_term: clean(p.get('utm_term')),
    utm_content: clean(p.get('utm_content')),
    gclid: clean(p.get('gclid')),
    msclkid: clean(p.get('msclkid')),
    fbclid: clean(p.get('fbclid')),
  }
  const referrer = clean(document.referrer, 500)
  const { source, medium } = classifySource(base, referrer, url.hostname.replace(/^www\./, ''))
  return {
    ...base,
    landing_page: clean(url.pathname + url.search, 500),
    referrer,
    traffic_source: source,
    traffic_medium: medium,
    captured_at: new Date().toISOString(),
  }
}

const safeGet = (storage: Storage, key: string): string | null => {
  try {
    return storage.getItem(key)
  } catch {
    return null
  }
}
const safeSet = (storage: Storage, key: string, value: string) => {
  try {
    storage.setItem(key, value)
  } catch {
    /* storage unavailable (private mode); attribution falls back to in-memory */
  }
}

let memory: Attribution | null = null

/** Call once on app start. Safe to call repeatedly. */
export const captureAttribution = (): Attribution => {
  if (memory) return memory

  let last: Touch | null = null
  const storedLast = safeGet(sessionStorage, SESSION_KEY)
  if (storedLast) {
    try {
      last = JSON.parse(storedLast) as Touch
    } catch {
      last = null
    }
  }
  if (!last) {
    last = buildTouch()
    safeSet(sessionStorage, SESSION_KEY, JSON.stringify(last))
  }

  let first: Touch | null = null
  const storedFirst = safeGet(localStorage, FIRST_KEY)
  if (storedFirst) {
    try {
      const parsed = JSON.parse(storedFirst) as { touch: Touch; expires: number }
      if (parsed.expires > Date.now()) first = parsed.touch
    } catch {
      first = null
    }
  }
  if (!first) {
    first = last
    safeSet(localStorage, FIRST_KEY, JSON.stringify({ touch: first, expires: Date.now() + FIRST_TTL_MS }))
  }

  memory = { first_touch: first, last_touch: last }
  return memory
}

export const getAttribution = (): Attribution => memory ?? captureAttribution()
