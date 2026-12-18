/**
 * Import the WordPress backup (wp-backup/) into Payload. Idempotent: re-running updates
 * existing documents (matched by WordPress id / media path / redirect source).
 *
 *   npm run import:wp                 # uses .env (local DB, local media storage)
 *   BLOB_READ_WRITE_TOKEN=... DATABASE_URL=... npm run import:wp   # production
 */
import config from '@payload-config'
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import fs from 'fs'
import { JSDOM } from 'jsdom'
import path from 'path'
import { getPayload, type Payload } from 'payload'

const ROOT = path.resolve(process.cwd(), 'wp-backup')
const SITE = 'https://dror-altun.co.il'
const UPLOADS_RE = /https?:\/\/(?:www\.)?dror-altun\.co\.il\/wp-content\/uploads\/([^"'\s)<>,]+)/g
const LIVE_PAGE_MIN_ID = 1412 // the current ("v2") pages; older ids are the archived /v1/ site
const FUNDRAISING_PAGE_ID = 1505
const SKIP_POSTS = new Set([1]) // WordPress default "Hello world!"
const EN_CATEGORY = 30

type WpItem = {
  id: number
  slug: string
  link: string
  date_gmt: string
  modified_gmt: string
  title: { rendered: string }
  content: { rendered: string }
  excerpt?: { rendered: string }
  categories?: number[]
  featured_media?: number
  yoast_head_json?: { title?: string; description?: string; og_image?: { url: string }[] }
}
type WpMedia = { id: number; source_url: string; alt_text?: string; title: { rendered: string }; mime_type: string }

const readJson = <T>(f: string): T => JSON.parse(fs.readFileSync(path.join(ROOT, 'json', f), 'utf8'))
const decode = (s: string) => {
  try {
    return decodeURIComponent(s)
  } catch {
    return s
  }
}
const decodeEntities = (s: string) => new JSDOM(`<body>${s}</body>`).window.document.body.textContent ?? s
const log = (...a: unknown[]) => console.log('[import]', ...a)

// ---------------------------------------------------------------- media
async function importMedia(payload: Payload) {
  const items = readJson<WpMedia[]>('media.json')
  const byWpPath = new Map<string, { id: number; url: string }>()
  const byWpId = new Map<number, number>()
  let created = 0
  for (const m of items) {
    const wpPath = decode(m.source_url.split('/wp-content/uploads/')[1])
    const file = path.join(ROOT, 'media', wpPath)
    const existing = await payload.find({ collection: 'media', where: { wpPath: { equals: wpPath } }, limit: 1, depth: 0 })
    let doc = existing.docs[0]
    if (!doc) {
      if (!fs.existsSync(file) || fs.statSync(file).size === 0) {
        log('MISSING media file, skipped:', wpPath)
        continue
      }
      doc = await payload.create({
        collection: 'media',
        data: { alt: decodeEntities(m.alt_text || ''), wpPath },
        filePath: file,
      })
      created++
    }
    byWpPath.set(wpPath, { id: doc.id, url: doc.url! })
    byWpId.set(m.id, doc.id)
  }
  // Files referenced by page HTML but not registered as WordPress attachments.
  const walk = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]))
  for (const file of walk(path.join(ROOT, 'media'))) {
    const wpPath = path.relative(path.join(ROOT, 'media'), file).split(path.sep).join('/')
    if (byWpPath.has(wpPath) || fs.statSync(file).size === 0) continue
    const existing = await payload.find({ collection: 'media', where: { wpPath: { equals: wpPath } }, limit: 1, depth: 0 })
    const doc = existing.docs[0] ?? (await payload.create({ collection: 'media', data: { alt: '', wpPath }, filePath: file }))
    if (!existing.docs[0]) created++
    byWpPath.set(wpPath, { id: doc.id, url: doc.url! })
  }
  log(`media: ${items.length} attachments in backup, ${created} uploaded now, ${byWpPath.size} available`)
  return { byWpPath, byWpId }
}

type MediaMaps = Awaited<ReturnType<typeof importMedia>>

function findMedia(maps: MediaMaps, rawPath: string) {
  const p = decode(rawPath.split('?')[0])
  return (
    maps.byWpPath.get(p) ??
    maps.byWpPath.get(p.replace(/-(\d+x\d+|scaled)(?=\.[a-z0-9]+$)/i, '')) ??
    maps.byWpPath.get(p.replace(/-(\d+x\d+)(?=\.[a-z0-9]+$)/i, '-scaled')) ??
    maps.byWpPath.get(p.replace(/-e\d{10,}(?=\.[a-z0-9]+$)/i, ''))
  )
}

/** Point uploads at the media library, make internal links relative, drop srcset. */
function rewriteHtml(html: string, maps: MediaMaps, missing: Set<string>) {
  return html
    .replace(/\s(srcset|sizes)="[^"]*"/g, '')
    .replace(UPLOADS_RE, (full, p: string) => {
      const m = findMedia(maps, p)
      if (!m) {
        missing.add(p)
        return `/wp-content/uploads/${p}` // falls back to the redirect route
      }
      return m.url
    })
    .replace(/https?:\/\/(?:www\.)?dror-altun\.co\.il(?=\/)/g, '')
}

/** Inline <script> blocks → decoded source (the pages wrap code in atob(...)). */
function extractScripts(html: string) {
  const scripts: string[] = []
  const stripped = html.replace(/<script\b[^>]*>([\s\S]*?)<\/script>/g, (_, code: string) => {
    const m = code.match(/atob\("([^"]+)"\)/)
    scripts.push(m ? Buffer.from(m[1], 'base64').toString('utf8') : code.trim())
    return ''
  })
  return { html: stripped, js: scripts.join('\n;\n') }
}

async function upsert(
  payload: Payload,
  collection: 'pages' | 'posts' | 'stories',
  wpId: number,
  data: Record<string, unknown>,
) {
  const found = await payload.find({ collection, where: { wpId: { equals: wpId } }, limit: 1, depth: 0, draft: true })
  const payloadData = { ...data, wpId, _status: 'published' } as never
  if (found.docs[0]) return payload.update({ collection, id: found.docs[0].id, data: payloadData, depth: 0 })
  return payload.create({ collection, data: payloadData, depth: 0 })
}

function seoFrom(item: WpItem, maps: MediaMaps) {
  const y = item.yoast_head_json
  if (!y) return undefined
  const img = y.og_image?.[0]?.url?.split('/wp-content/uploads/')[1]
  return {
    title: y.title ? decodeEntities(y.title) : undefined,
    description: y.description ? decodeEntities(y.description) : undefined,
    image: img ? findMedia(maps, img)?.id : undefined,
  }
}

// ---------------------------------------------------------------- pages
async function importPages(payload: Payload, maps: MediaMaps, missing: Set<string>) {
  const pages = readJson<WpItem[]>('pages.json').filter((p) => p.id >= LIVE_PAGE_MIN_ID && p.id !== FUNDRAISING_PAGE_ID)
  for (const p of pages) {
    const pathname = decode(new URL(p.link).pathname)
    const language = pathname.startsWith('/en/') ? 'en' : 'he'
    const isHome = pathname === '/' || pathname === '/en/home/'
    const { html, js } = extractScripts(p.content.rendered)
    await upsert(payload, 'pages', p.id, {
      title: decodeEntities(p.title.rendered),
      slug: decode(p.slug),
      language,
      isHome,
      html: rewriteHtml(html, maps, missing).trim(),
      js,
      meta: seoFrom(p, maps),
    })
    log('page', pathname)
  }
  return pages.length
}

// ---------------------------------------------------------------- posts & stories
let editorConfig: Awaited<ReturnType<typeof editorConfigFactory.default>>

function cleanWpHtml(html: string) {
  const dom = new JSDOM(`<body>${html}</body>`)
  const doc = dom.window.document
  // unwrap Elementor containers
  doc.querySelectorAll('[class*="elementor"], .e-con-inner').forEach((el) => {
    el.replaceWith(...Array.from(el.childNodes))
  })
  doc.querySelectorAll('span[style*="white-space:pre"]').forEach((el) => el.replaceWith(' '))
  doc.querySelectorAll('p').forEach((p) => {
    if (!p.textContent?.trim() && !p.querySelector('img,video,iframe')) p.remove()
  })
  return doc.body.innerHTML
}

async function toLexical(html: string, maps: MediaMaps, missing: Set<string>) {
  // Replace media with markers, convert, then swap markers for upload nodes.
  let usedFirstImage: number | undefined
  const marked = cleanWpHtml(html)
    .replace(/<figure\b[^>]*>([\s\S]*?)<\/figure>/g, (f, inner: string) => inner)
    .replace(/<(img|video|source)\b[^>]*\bsrc="([^"]+)"[^>]*>(?:\s*<\/video>)?/g, (tag, _t, src: string) => {
      const p = src.split('/wp-content/uploads/')[1]
      const m = p ? findMedia(maps, p) : undefined
      if (!m) {
        if (p) missing.add(p)
        return ''
      }
      if (tag.startsWith("<img")) usedFirstImage ??= m.id
      return `<p>@@MEDIA:${m.id}@@</p>`
    })
    .replace(/<video\b[^>]*>|<\/video>|<figcaption[\s\S]*?<\/figcaption>/g, '')
  const fixedLinks = rewriteHtml(marked, maps, missing)
  const state = convertHTMLToLexical({ editorConfig, html: fixedLinks, JSDOM })
  const children = state.root.children.flatMap((node: any) => {
    const text = (node.children ?? []).map((c: any) => c.text ?? '').join('')
    const ids = [...text.matchAll(/@@MEDIA:(\d+)@@/g)].map((m) => Number(m[1]))
    if (!ids.length) return [node]
    return ids.map((value) => ({ type: 'upload', version: 3, format: '', fields: null, relationTo: 'media', value }))
  })
  // The HTML importer percent-encodes absolute link URLs (http%3A%2F%2F…) – undo that.
  const fixUrls = (node: any) => {
    if ((node.type === 'link' || node.type === 'autolink') && /^[a-z]+%3A/i.test(node.fields?.url ?? ''))
      node.fields.url = decode(node.fields.url)
    node.children?.forEach(fixUrls)
  }
  children.forEach(fixUrls)
  state.root.children = children as never
  return { content: state, firstMedia: usedFirstImage }
}

async function importEntries(payload: Payload, kind: 'posts' | 'stories', maps: MediaMaps, missing: Set<string>) {
  const items = readJson<WpItem[]>(`${kind}.json`).filter((p) => !SKIP_POSTS.has(p.id) || kind === 'stories')
  for (const p of items) {
    const language = p.categories?.includes(EN_CATEGORY) ? 'en' : 'he'
    const { content, firstMedia } = await toLexical(p.content.rendered, maps, missing)
    const featured = p.featured_media ? maps.byWpId.get(p.featured_media) : undefined
    await upsert(payload, kind, p.id, {
      title: decodeEntities(p.title.rendered),
      slug: decode(p.slug),
      language,
      publishedAt: new Date(p.date_gmt + 'Z').toISOString(),
      content,
      featuredImage: featured ?? (kind === 'posts' ? firstMedia : undefined),
      meta: seoFrom(p, maps),
    })
  }
  log(`${kind}: ${items.length}`)
  return items.length
}

// ---------------------------------------------------------------- globals & redirects
function parseSnippets() {
  const xml = fs.readFileSync(path.join(ROOT, 'wordpress-export.xml'), 'utf8')
  const codes = [...xml.matchAll(/_elementor_code\]\]><\/wp:meta_key>\s*<wp:meta_value><!\[CDATA\[([\s\S]*?)\]\]><\/wp:meta_value>/g)].map(
    (m) => m[1].trim(),
  )
  return {
    head: codes.filter((c) => c.includes('googletagmanager')).join('\n'),
    body: codes.filter((c) => !c.includes('googletagmanager')).join('\n'),
  }
}

async function importGlobals(payload: Payload, maps: MediaMaps, missing: Set<string>) {
  const pages = readJson<WpItem[]>('pages.json')
  const fig = pages.find((p) => p.id === FUNDRAISING_PAGE_ID)!
  const text = decodeEntities(fig.content.rendered)
  const num = (re: RegExp) => Number((text.match(re)?.[1] ?? '0').replace(/[^\d]/g, ''))
  await payload.updateGlobal({
    slug: 'fundraising',
    data: {
      raised: num(/נאסף[^:\d]*:\s*([\d,.\s]+)/),
      goal: num(/יעד[^:\d]*:\s*([\d,.\s]+)/),
      figuresUpdatedAt: new Date(fig.modified_gmt + 'Z').toISOString(),
    },
  })

  const part = (id: number, tag: 'header' | 'footer') => {
    const html = pages.find((p) => p.id === id)!.content.rendered
    const m = html.match(new RegExp(`<${tag}\\b[\\s\\S]*?</${tag}>`))
    return m ? rewriteHtml(m[0], maps, missing) : ''
  }
  const home = pages.find((p) => p.id === LIVE_PAGE_MIN_ID)!
  const { js } = extractScripts(home.content.rendered)
  const menuScript = js.split('\n;\n').find((s) => s.includes('__v2menu')) ?? ''
  // Shared page CSS (.nav, .mbar, mobile breakpoints…) without the embedded handwriting font.
  const sharedCss = [...home.content.rendered.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)]
    .map((m) => m[1])
    .filter((css) => css.includes('.nav{'))
    .map((css) => css.replace(/@font-face\{[^}]*\}/g, ''))
    .join('\n')
  const fontLinks =
    '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@500;700;900&family=Assistant:wght@400;600;700;800&display=swap" rel="stylesheet">' +
    `<style>${sharedCss}</style>`
  const snippets = parseSnippets()
  const wrap = (html: string, dir: 'rtl' | 'ltr') =>
    `<div dir="${dir}" style="font-family:'Assistant',system-ui,sans-serif;color:#1b231d;font-size:17px;line-height:1.6">${html}</div>`
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      headerHe: fontLinks + wrap(part(1412, 'header'), 'rtl'),
      footerHe: wrap(part(1412, 'footer'), 'rtl'),
      headerEn: fontLinks + wrap(part(1419, 'header'), 'ltr'),
      footerEn: wrap(part(1419, 'footer'), 'ltr'),
      templateJs: menuScript,
      headCode: snippets.head,
      bodyCode: snippets.body,
      siteNameHe: 'בדרכי - דרור אלטון',
      siteNameEn: 'BeDarki - Dror Altun',
    },
  })
  log('globals: fundraising + site settings')
}

async function importRedirects(payload: Payload) {
  const pages = readJson<WpItem[]>('pages.json')
  const livePaths = new Set(
    pages.filter((p) => p.id >= LIVE_PAGE_MIN_ID).map((p) => decode(new URL(p.link).pathname)),
  )
  const rules: [string, string][] = [
    ['/en/', '/en/home/'],
    ['/donation-figures/', '/'],
    ['/2024/12/22/hello-world/', '/'],
    ['/stories/', '/משפחה-וחברים-מספרים/'],
    ['/v1/', '/'],
    ['/en/v1-en/', '/en/home/'],
  ]
  for (const p of pages.filter((p) => p.id < LIVE_PAGE_MIN_ID)) {
    const from = decode(new URL(p.link).pathname)
    const lang = from.startsWith('/en/') ? 'en' : 'he'
    const slug = decode(p.slug)
    const candidate = lang === 'en' ? `/en/${slug}/` : `/${slug}/`
    rules.push([from, livePaths.has(candidate) ? candidate : lang === 'en' ? '/en/home/' : '/'])
  }
  for (const [from, to] of rules) {
    const found = await payload.find({ collection: 'redirects', where: { from: { equals: from } }, limit: 1 })
    if (found.docs[0]) await payload.update({ collection: 'redirects', id: found.docs[0].id, data: { to } })
    else await payload.create({ collection: 'redirects', data: { from, to, permanent: true } })
  }
  log(`redirects: ${rules.length}`)
}

// ---------------------------------------------------------------- main
const payload = await getPayload({ config })
editorConfig = await editorConfigFactory.default({ config: payload.config })
const missing = new Set<string>()
const maps = await importMedia(payload)
const nPages = await importPages(payload, maps, missing)
const nPosts = await importEntries(payload, 'posts', maps, missing)
const nStories = await importEntries(payload, 'stories', maps, missing)
await importGlobals(payload, maps, missing)
await importRedirects(payload)
log(`done: ${nPages} pages, ${nPosts} posts, ${nStories} stories, ${maps.byWpPath.size} media`)
if (missing.size) {
  log(`WARNING ${missing.size} referenced uploads not in the media library:`)
  for (const m of missing) log('   ', m)
}
process.exit(0)
