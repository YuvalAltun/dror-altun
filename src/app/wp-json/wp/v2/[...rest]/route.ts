/**
 * Minimal read-only WordPress REST API compatibility layer.
 *
 * The hand-built pages migrated from WordPress contain scripts that fetch
 * /wp-json/wp/v2/{posts,stories,pages/1505}. This route answers those requests from
 * Payload so the scripts keep working unchanged.
 */
import { NextResponse, type NextRequest } from 'next/server'

import { WP_CATEGORY, type Lang } from '../../../../../fields/shared'
import { getClient, plainExcerpt, richTextToHTML } from '../../../../../lib/content'
import type { Post, Story } from '../../../../../payload-types'

const FUNDRAISING_PAGE_ID = 1505
const HEADERS = { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=600' }

function langsFromCategories(param: string | null): Lang[] {
  if (!param) return ['he', 'en']
  const ids = param.split(',').map((s) => Number(s.trim()))
  const langs = (Object.entries(WP_CATEGORY) as [Lang, number][]).filter(([, id]) => ids.includes(id)).map(([l]) => l)
  return langs
}

function pick<T extends Record<string, unknown>>(obj: T, fields: string | null): Partial<T> {
  if (!fields) return obj
  const out: Partial<T> = {}
  for (const f of fields.split(',').map((s) => s.trim()))
    if (f in obj) (out as Record<string, unknown>)[f] = obj[f]
  return out
}

function toWp(doc: Post | Story, origin: string) {
  const html = richTextToHTML(doc.content)
  const lang = doc.language === 'en' ? 'en' : 'he'
  const featured =
    doc.featuredImage &&
    typeof doc.featuredImage === 'object' &&
    doc.featuredImage.url &&
    doc.featuredImage.mimeType?.startsWith('image/')
      ? `<p><img src="${doc.featuredImage.url}" alt=""></p>`
      : ''
  // Original scripts take the first <img> in content as the card image.
  const content = html.includes('<img') ? html : featured + html
  const excerpt = doc.excerpt || plainExcerpt(html, 220)
  return {
    id: doc.wpId ?? doc.id,
    date: doc.publishedAt,
    modified: doc.updatedAt,
    link: new URL(doc.path ?? '/', origin).toString(),
    title: { rendered: doc.title },
    content: { rendered: content, protected: false },
    excerpt: { rendered: `<p>${excerpt}</p>`, protected: false },
    categories: [WP_CATEGORY[lang]],
    lang,
  }
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ rest: string[] }> }) {
  const { rest } = await params
  const sp = req.nextUrl.searchParams
  const fields = sp.get('_fields')
  const origin = req.nextUrl.origin
  const payload = await getClient()
  const [type, id] = rest

  if (type === 'posts' || type === 'stories') {
    const langs = langsFromCategories(sp.get('categories'))
    if (!langs.length) return NextResponse.json([], { headers: HEADERS })
    const perPage = Math.min(Math.max(Number(sp.get('per_page')) || 10, 1), 100)
    const page = Math.max(Number(sp.get('page')) || 1, 1)
    const res = await payload.find({
      collection: type,
      where: { _status: { equals: 'published' }, language: { in: langs } },
      sort: '-publishedAt',
      limit: perPage,
      page,
      depth: 2,
    })
    const body = res.docs.map((d) => pick(toWp(d, origin), fields))
    return NextResponse.json(body, {
      headers: { ...HEADERS, 'X-WP-Total': String(res.totalDocs), 'X-WP-TotalPages': String(res.totalPages) },
    })
  }

  if (type === 'pages' && Number(id) === FUNDRAISING_PAGE_ID) {
    const f = await payload.findGlobal({ slug: 'fundraising' })
    // Same wording as the old WordPress page – the scripts parse these two lines.
    const rendered = `<h2>נתוני הגיוס לאתר</h2>\n<p>נאסף עד כה (₪): ${f.raised ?? 0}</p>\n<p>יעד הגיוס (₪): ${f.goal ?? 0}</p>\n`
    const body = {
      id: FUNDRAISING_PAGE_ID,
      modified: f.figuresUpdatedAt ?? f.updatedAt ?? new Date().toISOString(),
      content: { rendered, protected: false },
    }
    return NextResponse.json(pick(body, fields), { headers: HEADERS })
  }

  return NextResponse.json({ code: 'rest_no_route', message: 'No route was found.' }, { status: 404 })
}
