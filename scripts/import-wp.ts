/**
 * One-off import of the WordPress backup (wp-backup/) into Payload. Idempotent: re-running
 * updates existing items (matched by WordPress id, media path, gallery image, redirect source).
 *
 *   npm run import:wp      # target = DATABASE_URL (+ BLOB_READ_WRITE_TOKEN for production)
 *
 * What it imports:
 *   media      every WordPress attachment and file in wp-backup/media
 *   news       Hebrew posts (+ English title/summary from the English "What's new" page,
 *              English body where an English post exists)
 *   stories    Hebrew stories paired with their English translations (STORY_PAIRS), with the
 *              name/role/quote/group shown on the stories page cards
 *   gallery    the photos of the "Our Dror" gallery, in order, with captions in both languages
 *   globals    fundraising figures
 *   redirects  old WordPress addresses (archived /v1/ site, etc.)
 */
import config from '@payload-config'
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import fs from 'fs'
import { JSDOM } from 'jsdom'
import path from 'path'
import { getPayload, type Payload } from 'payload'

import type { Gallery } from '../src/payload-types'

const ROOT = path.resolve(process.cwd(), 'wp-backup')
const LIVE_PAGE_MIN_ID = 1412 // current pages; lower ids are the archived /v1/ site
const FUNDRAISING_PAGE_ID = 1505
const SKIP_POSTS = new Set([1, 907]) // "Hello world!"; 907 is the English version of 898
const EN_POST_OF: Record<number, number> = { 898: 907 }
const PINNED_POST = 1380 // the "latest summary" highlighted on What's new
const EN_TITLE_OVERRIDES: Record<number, string> = { 1380: 'Highlights, August to October 2026' }
/** The pinned summary had hand-written highlights on the What's new page instead of a summary. */
/** Updates that were listed under the date of the event, not the day they were published (by slug prefix). */
const EVENT_DATES: [string, string][] = [
  ['9-8-2026-ציון-יום-ההולדת', '2026-08-09'],
  ['מרתון-ירושלים-17-4-2026', '2026-04-17'],
  ['הכשרת-שביל-מעלות-דרור', '2026-04-17'],
  ['הזמנה-לגיוס-קהילתי-ב-13-2', '2026-02-13'],
]
type Points = { label: string; text: string }[]
/** Full quotes shown on the original home page (the stories page had shortened ones). */
const QUOTE_OVERRIDES: Record<number, { he: string; en: string }> = {
  296: {
    he: 'הוא ללא ספק היה הקצין הטוב ביותר שפגשתי, ואחד האנשים הכי טובים שהכרתי בחיי.',
    en: 'He was without a doubt the best officer I ever met, and one of the best people I have known in my life.',
  },
  291: {
    he: 'בסמל הצוות שלנו יש אייל משולב עם אריה – אתה היית האריה.',
    en: 'In our team’s emblem there’s a deer combined with a lion – you were the lion.',
  },
}
const SUMMARY_OVERRIDES: Record<number, { he: string; en: string; image: string; points: { he: Points; en: Points } }> = {
  1380: {
    he: 'הקבלן החל בעבודות התשתית, צורית תשתתף בתחזוקת האתר, קמפיין אוקטובר גייס כ־20,000 ₪ – ולהשלמת האתר חסרים עדיין כמיליון ₪.',
    en: 'Infrastructure works have begun, Tzurit will share in maintaining the site, and an October campaign raised about ₪20,000 – about ₪1 million is still needed to complete the site.',
    image: '2026/10/WhatsApp-Image-2026-10-26-at-22.54.01.jpeg',
    points: {
      he: [
        { label: 'ציון דרך', text: 'הקבלן החל באמצע אוקטובר בעבודות התשתית. הוזמן חיבור חשמל, הותקנו מונה וקו מים. עלות התשתיות מוערכת בכ־400,000 ₪.' },
        { label: 'צורית', text: 'אסיפת היישוב אישרה ברוב גדול שצורית תשתתף בתחזוקה השוטפת של האתר.' },
        { label: 'גיוס', text: 'מכירות צעצועים, עציצים וספרים; קמפיין באוקטובר גייס כ־20,000 ₪; התקבלו תרומות משמעותיות מחו״ל. להשלמת האתר חסרים עדיין כמיליון ₪.' },
        { label: 'מנהלה', text: 'בקשה לסעיף 46 (זיכוי מס לתורמים) הוגשה במאי לרשות המסים.' },
        { label: 'בקרוב', text: '400 מארזי יין לחנוכה, וספסלי ״מה נשמע״ שייבנו מצמיגים, בטון ופסיפס.' },
      ],
      en: [
        { label: 'Milestone', text: 'The contractor began infrastructure works in mid-October. Electricity was ordered, a meter and water line installed. Infrastructure is estimated at about ₪400,000.' },
        { label: 'Tzurit', text: 'The community assembly voted by a large majority for Tzurit to share in maintaining the site.' },
        { label: 'Fundraising', text: 'Toy, plant and book sales; an October campaign raised about ₪20,000; significant donations came from abroad. About ₪1 million is still needed to complete the site.' },
        { label: 'Admin', text: 'A Section 46 application (tax credit for donors) was submitted to the Tax Authority in May.' },
        { label: 'Coming up', text: '400 wine gift packs for Hanukkah, and “How are you?” benches built from tires, concrete and mosaic.' },
      ],
    },
  },
}

/** Hebrew story id → English story id (same text, translated). */
const STORY_PAIRS: Record<number, number> = {
  297: 495, 296: 496, 291: 497, 292: 498, 290: 499, 289: 500, 288: 501, 286: 502, 285: 503,
  284: 504, 283: 505, 282: 506, 281: 507, 280: 508, 279: 509, 274: 510, 273: 511,
  855: 875, 862: 876, 864: 877, 854: 878, 857: 879, 858: 880, 859: 881, 860: 882, 861: 883, 863: 884,
}
/** Groups for stories that have no card on the stories page (obvious ones only). */
const STORY_GROUPS: Record<number, 'fam' | 'unit' | 'friends'> = {
  267: 'fam', 274: 'fam', 282: 'fam', 289: 'fam', 295: 'fam', 864: 'fam', 270: 'unit', 859: 'unit',
}
/** Stories quoted on the home page. */
const HOME_STORIES = new Set([296, 291, 856])

type WpItem = {
  id: number
  slug: string
  link: string
  date_gmt: string
  modified_gmt: string
  title: { rendered: string }
  content: { rendered: string }
  categories?: number[]
  featured_media?: number
}
type WpMedia = { id: number; source_url: string; alt_text?: string }

const readJson = <T>(f: string): T => JSON.parse(fs.readFileSync(path.join(ROOT, 'json', f), 'utf8'))
const readHtml = (f: string) => fs.readFileSync(path.join(ROOT, 'html', `${f}.html`), 'utf8')
const decode = (s: string) => {
  try {
    return decodeURIComponent(s)
  } catch {
    return s
  }
}
const text = (s: string) => (new JSDOM(`<body>${s}</body>`).window.document.body.textContent ?? s).trim()
const unquote = (s: string) => s.replace(/^[״"“”]+|[״"“”]+$/g, '').trim()
const log = (...a: unknown[]) => console.log('[import]', ...a)
const uploadPath = (url: string) => decode(url.split('/wp-content/uploads/')[1] ?? '')

// ---------------------------------------------------------------- media
async function importMedia(payload: Payload) {
  const byWpPath = new Map<string, number>()
  const byWpId = new Map<number, number>()
  const alts = new Map(readJson<WpMedia[]>('media.json').map((m) => [uploadPath(m.source_url), m]))
  const walk = (dir: string): string[] =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]))
  let created = 0
  for (const file of walk(path.join(ROOT, 'media'))) {
    const wpPath = path.relative(path.join(ROOT, 'media'), file).split(path.sep).join('/')
    if (wpPath.startsWith('elementor/') || fs.statSync(file).size === 0) continue
    const existing = await payload.find({ collection: 'media', where: { wpPath: { equals: wpPath } }, limit: 1, depth: 0 })
    let doc = existing.docs[0]
    if (!doc) {
      doc = await payload.create({ collection: 'media', data: { alt: text(alts.get(wpPath)?.alt_text ?? ''), wpPath }, filePath: file })
      created++
    }
    byWpPath.set(wpPath, doc.id)
    const wp = alts.get(wpPath)
    if (wp) byWpId.set(wp.id, doc.id)
  }
  log(`media: ${byWpPath.size} files (${created} uploaded now)`)
  return { byWpPath, byWpId }
}
type MediaMaps = Awaited<ReturnType<typeof importMedia>>

function findMedia(maps: MediaMaps, raw: string): number | undefined {
  const p = decode(raw.split('?')[0])
  return (
    maps.byWpPath.get(p) ??
    maps.byWpPath.get(p.replace(/-(\d+x\d+|scaled)(?=\.[a-z0-9]+$)/i, '')) ??
    maps.byWpPath.get(p.replace(/-(\d+x\d+)(?=\.[a-z0-9]+$)/i, '-scaled')) ??
    maps.byWpPath.get(p.replace(/-e\d{10,}(?=\.[a-z0-9]+$)/i, ''))
  )
}

// ---------------------------------------------------------------- rich text

function cleanWpHtml(html: string) {
  const doc = new JSDOM(`<body>${html}</body>`).window.document
  doc.querySelectorAll('script, style').forEach((el) => el.remove())
  doc.querySelectorAll('[class*="elementor"], .e-con-inner').forEach((el) => el.replaceWith(...Array.from(el.childNodes)))
  doc.querySelectorAll('span[style*="white-space:pre"]').forEach((el) => el.replaceWith(' '))
  doc.querySelectorAll('p').forEach((p) => {
    if (!p.textContent?.trim() && !p.querySelector('img,video,iframe')) p.remove()
  })
  return doc.body.innerHTML
}

/** WordPress HTML → Lexical, with images/videos as uploads from the media library. */
function toLexical(html: string, maps: MediaMaps, missing: Set<string>) {
  let firstImage: number | undefined
  const marked = cleanWpHtml(html)
    .replace(/\s(srcset|sizes)="[^"]*"/g, '')
    .replace(/<figure\b[^>]*>([\s\S]*?)<\/figure>/g, (_f, inner: string) => inner)
    .replace(/<(img|video|source)\b[^>]*\bsrc="([^"]+)"[^>]*>(?:\s*<\/video>)?/g, (tag, _t, src: string) => {
      const p = uploadPath(src)
      const id = p ? findMedia(maps, p) : undefined
      if (!id) {
        if (p) missing.add(p)
        return ''
      }
      if (tag.startsWith('<img')) firstImage ??= id
      return `<p>@@MEDIA:${id}@@</p>`
    })
    .replace(/<video\b[^>]*>|<\/video>|<figcaption[\s\S]*?<\/figcaption>/g, '')
    .replace(/https?:\/\/(?:www\.)?dror-altun\.co\.il(?=\/)/g, '')
  const state = convertHTMLToLexical({ editorConfig, html: marked, JSDOM })
  const children = state.root.children.flatMap((node: any) => {
    const t = (node.children ?? []).map((c: any) => c.text ?? '').join('')
    const ids = [...t.matchAll(/@@MEDIA:(\d+)@@/g)].map((m) => Number(m[1]))
    if (!ids.length) return [node]
    return ids.map((value) => ({ type: 'upload', version: 3, format: '', fields: null, relationTo: 'media', value }))
  })
  const fixUrls = (node: any) => {
    // the HTML importer percent-encodes absolute URLs (http%3A%2F%2F…)
    if ((node.type === 'link' || node.type === 'autolink') && /^[a-z]+%3A/i.test(node.fields?.url ?? ''))
      node.fields.url = decode(node.fields.url)
    node.children?.forEach(fixUrls)
  }
  children.forEach(fixUrls)
  state.root.children = children as never
  return { content: state, firstImage }
}

// ---------------------------------------------------------------- localized upsert
async function upsert(
  payload: Payload,
  collection: 'posts' | 'stories',
  wpId: number,
  he: Record<string, unknown>,
  en: Record<string, unknown> | null,
) {
  const found = await payload.find({ collection, where: { wpId: { equals: wpId } }, limit: 1, depth: 0, draft: true, locale: 'he' })
  const heData = { ...he, wpId, _status: 'published' } as never
  const doc = found.docs[0]
    ? await payload.update({ collection, id: found.docs[0].id, locale: 'he', data: heData, depth: 0 })
    : await payload.create({ collection, locale: 'he', data: heData, depth: 0 })
  if (en) await payload.update({ collection, id: doc.id, locale: 'en', data: { ...en, _status: 'published' } as never, depth: 0 })
  return doc
}

function checkSlug(kind: string, original: string, saved: string | null | undefined) {
  if (saved !== original) log(`WARNING ${kind} slug changed: ${original} → ${saved}`)
}

// ---------------------------------------------------------------- news
function newsMap(page: string): Record<string, [string, string, string]> {
  const m = readHtml(page).match(/data-map="([^"]*)"/)
  return m ? JSON.parse(text(m[1])) : {}
}

async function importNews(payload: Payload, maps: MediaMaps, missing: Set<string>) {
  const all = readJson<WpItem[]>('posts.json')
  const byId = new Map(all.map((p) => [p.id, p]))
  const he = newsMap('מה-חדש')
  const en = newsMap('en__whats-new')
  // The English list refers to 898 by its English post's id.
  for (const [heId, enId] of Object.entries(EN_POST_OF)) if (en[enId]) en[heId] = en[enId]
  let n = 0
  for (const p of all.filter((p) => !SKIP_POSTS.has(p.id))) {
    const meta = he[p.id]
    const { content, firstImage } = toLexical(p.content.rendered, maps, missing)
    const override = SUMMARY_OVERRIDES[p.id]
    const image = (p.featured_media && maps.byWpId.get(p.featured_media)) || firstImage || (override && findMedia(maps, override.image))
    const slug = decode(p.slug)
    const eventDate = EVENT_DATES.find(([prefix]) => slug.startsWith(prefix))?.[1]
    const enMeta = en[p.id]
    const enPost = EN_POST_OF[p.id] ? byId.get(EN_POST_OF[p.id]) : undefined
    const enTitle = enMeta?.[1] ?? EN_TITLE_OVERRIDES[p.id] ?? (enPost ? text(enPost.title.rendered) : undefined)
    const doc = await upsert(
      payload,
      'posts',
      p.id,
      {
        title: meta?.[1] ?? text(p.title.rendered),
        excerpt: meta?.[2] ?? override?.he ?? '',
        content,
        slug,
        publishedAt: new Date(p.date_gmt + 'Z').toISOString(),
        category: meta?.[0] ?? 'foundation',
        image: image ?? null,
        pinned: p.id === PINNED_POST,
        eventDate: eventDate ? `${eventDate}T10:00:00.000Z` : null,
        highlights: override?.points.he ?? [],
      },
      enTitle
        ? {
            title: enTitle,
            excerpt: enMeta?.[2] ?? override?.en ?? '',
            highlights: override?.points.en ?? [],
            slug: enPost ? decode(enPost.slug) : undefined,
            content: enPost ? toLexical(enPost.content.rendered, maps, missing).content : null,
          }
        : null,
    )
    checkSlug('news', slug, doc.slug)
    n++
  }
  log(`news: ${n}`)
}

// ---------------------------------------------------------------- stories
type Card = { group: string; quote: string; name: string; role: string; slug: string }

function storyCards(page: string): Card[] {
  const doc = new JSDOM(readHtml(page)).window.document
  return Array.from(doc.querySelectorAll('[data-v1-st] > article')).map((a) => ({
    group: a.getAttribute('data-c') ?? '',
    quote: unquote(a.querySelector('p')?.textContent ?? ''),
    name: a.querySelector('b')?.textContent?.trim() ?? '',
    role: a.querySelector('b + div')?.textContent?.trim() ?? '',
    slug: decode(a.querySelector('a')?.getAttribute('href') ?? '').replace(/^\/stories\/|\/$/g, ''),
  }))
}

async function importStories(payload: Payload, maps: MediaMaps, missing: Set<string>) {
  const all = readJson<WpItem[]>('stories.json')
  const byId = new Map(all.map((s) => [s.id, s]))
  const heCards = storyCards('משפחה-וחברים-מספרים')
  const enCards = storyCards('en__family-and-friends-share-stories')
  // The two lists show the same people in the same order; the English links are unreliable.
  const cardOf = new Map<number, { he: Card; en?: Card }>()
  heCards.forEach((c, i) => {
    const s = all.find((x) => decode(x.slug) === c.slug)
    if (s) cardOf.set(s.id, { he: c, en: enCards[i] })
    else log('WARNING story card without story:', c.slug)
  })
  const enIds = new Set(Object.values(STORY_PAIRS))
  let n = 0
  for (const s of all.filter((x) => !enIds.has(x.id))) {
    const title = text(s.title.rendered)
    const card = cardOf.get(s.id)
    const enStory = STORY_PAIRS[s.id] ? byId.get(STORY_PAIRS[s.id]) : undefined
    const [defaultName, defaultRole] = title.split(/\s+[–-]\s+/)
    const slug = decode(s.slug)
    const doc = await upsert(
      payload,
      'stories',
      s.id,
      {
        title,
        name: card?.he.name ?? defaultName,
        role: card?.he.role ?? defaultRole ?? '',
        quote: QUOTE_OVERRIDES[s.id]?.he ?? card?.he.quote ?? '',
        content: toLexical(s.content.rendered, maps, missing).content,
        slug,
        publishedAt: new Date(s.date_gmt + 'Z').toISOString(),
        category: card?.he.group || STORY_GROUPS[s.id] || null,
        onHome: HOME_STORIES.has(s.id),
      },
      enStory || card?.en
        ? {
            title: enStory ? text(enStory.title.rendered) : card!.en!.name,
            name: card?.en?.name ?? (enStory ? text(enStory.title.rendered).split(/\s+[–-]\s+/)[0] : ''),
            role: card?.en?.role ?? '',
            quote: QUOTE_OVERRIDES[s.id]?.en ?? card?.en?.quote ?? '',
            slug: enStory ? decode(enStory.slug) : undefined,
            content: enStory ? toLexical(enStory.content.rendered, maps, missing).content : null,
          }
        : null,
    )
    checkSlug('story', slug, doc.slug)
    n++
  }
  log(`stories: ${n} (${Object.keys(STORY_PAIRS).length} with English translations)`)
}

// ---------------------------------------------------------------- gallery
type GalleryItem = { cat: string; caption: string; full: string }

function galleryItems(page: string): GalleryItem[] {
  const doc = new JSDOM(readHtml(page)).window.document
  return Array.from(doc.querySelectorAll('#gallery button[data-gi]')).map((b) => ({
    cat: b.getAttribute('data-cat') ?? '',
    caption: b.getAttribute('data-c') ?? '',
    full: uploadPath(b.getAttribute('data-full') ?? ''),
  }))
}

async function importGallery(payload: Payload, maps: MediaMaps, missing: Set<string>) {
  const he = galleryItems('דרורי-שלנו')
  const en = galleryItems('en__our-dror')
  const home = new Set(
    Array.from(new JSDOM(readHtml('index')).window.document.querySelectorAll('[aria-label="תמונות מחייו של דרור"] img')).map((i) =>
      uploadPath(i.getAttribute('src') ?? ''),
    ),
  )
  const enByImage = new Map(en.map((e) => [e.full, e]))
  let n = 0
  for (const item of he) {
    const image = findMedia(maps, item.full)
    if (!image) {
      missing.add(item.full)
      continue
    }
    const data = { image, category: item.cat as Gallery['category'], onHome: home.has(item.full) }
    const found = await payload.find({ collection: 'gallery', where: { image: { equals: image } }, limit: 1, depth: 0 })
    const doc = found.docs[0]
      ? await payload.update({ collection: 'gallery', id: found.docs[0].id, locale: 'he', data: { ...data, caption: item.caption } })
      : await payload.create({ collection: 'gallery', locale: 'he', data: { ...data, caption: item.caption } })
    const enCaption = enByImage.get(item.full)?.caption
    if (enCaption) await payload.update({ collection: 'gallery', id: doc.id, locale: 'en', data: { caption: enCaption } })
    n++
  }
  const notInGallery = [...home].filter((p) => !he.some((h) => h.full === p))
  if (notInGallery.length) log('WARNING home-strip photos not in the gallery:', notInGallery)
  log(`gallery: ${n} photos (${he.filter((h) => home.has(h.full)).length} on the home page)`)
}

// ---------------------------------------------------------------- globals & redirects
async function importFundraising(payload: Payload) {
  const fig = readJson<WpItem[]>('pages.json').find((p) => p.id === FUNDRAISING_PAGE_ID)!
  const t = text(fig.content.rendered)
  const num = (re: RegExp) => Number((t.match(re)?.[1] ?? '0').replace(/[^\d]/g, ''))
  await payload.updateGlobal({
    slug: 'fundraising',
    data: {
      raised: num(/נאסף[^:\d]*:\s*([\d,.\s]+)/),
      goal: num(/יעד[^:\d]*:\s*([\d,.\s]+)/),
      figuresUpdatedAt: new Date(fig.modified_gmt + 'Z').toISOString(),
    },
  })
  log('fundraising figures')
}

async function importRedirects(payload: Payload) {
  const pages = readJson<WpItem[]>('pages.json')
  const live = new Set(pages.filter((p) => p.id >= LIVE_PAGE_MIN_ID).map((p) => decode(new URL(p.link).pathname)))
  const rules: [string, string][] = [
    ['/donation-figures/', '/'],
    ['/2024/12/22/hello-world/', '/'],
    ['/stories/', '/משפחה-וחברים-מספרים/'],
    ['/en/stories/', '/en/family-and-friends-share-stories/'],
    ['/v1/', '/'],
    ['/en/v1-en/', '/en/home/'],
  ]
  for (const p of pages.filter((p) => p.id < LIVE_PAGE_MIN_ID)) {
    const from = decode(new URL(p.link).pathname)
    const lang = from.startsWith('/en/') ? 'en' : 'he'
    const slug = decode(p.slug)
    const candidate = lang === 'en' ? `/en/${slug}/` : `/${slug}/`
    rules.push([from, live.has(candidate) ? candidate : lang === 'en' ? '/en/home/' : '/'])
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
// Used by toLexical(); the functions above only run after this line.
const editorConfig = await editorConfigFactory.default({ config: payload.config })
const missing = new Set<string>()
const maps = await importMedia(payload)
await importNews(payload, maps, missing)
await importStories(payload, maps, missing)
await importGallery(payload, maps, missing)
await importFundraising(payload)
await importRedirects(payload)
if (missing.size) {
  log(`WARNING ${missing.size} referenced uploads not in the backup:`)
  for (const m of missing) log('   ', m)
}
log('done')
process.exit(0)
