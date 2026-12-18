import type { Lang } from '../fields/shared'

export const SITE_URL = 'https://dror-altun.co.il'

const prefix = (lang: Lang) => (lang === 'en' ? '/en' : '')

/** YYYY/MM/DD of a date in Israel time (WordPress permalinks used local dates). */
export function ymd(date: string | Date): [string, string, string] {
  const s = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jerusalem',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(date))
  const [y, m, d] = s.split('-')
  return [y, m, d]
}

/** News: /YYYY/MM/DD/slug/ (English under /en/) – same as the WordPress permalinks. */
export function newsPath(lang: Lang, slug: string, date: string | Date): string {
  const [y, m, d] = ymd(date)
  return `${prefix(lang)}/${y}/${m}/${d}/${slug}/`
}

/** Stories: /stories/slug/ and /en/stories/slug/. */
export function storyPath(lang: Lang, slug: string): string {
  return `${prefix(lang)}/stories/${slug}/`
}

/** Percent-encode a path for use in links and headers (Hebrew slugs). */
export const encodePath = (p: string) => encodeURI(p)

export const absoluteUrl = (p: string) => SITE_URL + encodePath(p)

/**
 * Uploaded files: Blob URLs in production; in local development Payload serves them from
 * this server (http://localhost:3000/api/media/file/…), which next/image needs as a path.
 */
export function mediaUrl(url: string): string {
  const own = process.env.NEXT_PUBLIC_SERVER_URL
  const rel = own && url.startsWith(own) ? url.slice(own.length) || '/' : url
  // trailingSlash adds a slash after file names; files are served without it.
  return rel.replace(/(\.[a-z0-9]{2,5})\/$/i, '$1')
}
