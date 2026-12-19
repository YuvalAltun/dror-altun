import 'server-only'

import config from '@payload-config'
import { getPayload, type Where } from 'payload'
import { cache } from 'react'

import type { Lang } from '../fields/shared'
import type { Gallery, Media, Post, Story } from '../payload-types'
import { mediaUrl, newsPath, storyPath, ymd as ymdOf } from './urls'

/*
 * Server-side data access for the public site. Pages receive plain view models (below)
 * instead of raw Payload documents. The Local API skips access control, so every query
 * filters on published status explicitly.
 */

export const getClient = cache(() => getPayload({ config }))

export type Img = { url: string; alt: string; width?: number; height?: number }

export type NewsItem = {
  id: number
  title: string
  excerpt: string
  category: string
  date: string
  path: string
  image: Img | null
  pinned: boolean
  highlights: { label: string; text: string }[]
}

export type StoryItem = {
  id: number
  title: string
  /** First lines of the story as plain text (for cards and search snippets). */
  excerpt: string
  name: string
  role: string
  quote: string
  category: string | null
  date: string
  path: string
}

export type Photo = { id: number; image: Img; caption: string; category: string }

export type Fundraising = { raised: number; goal: number; percent: number; asOf: string | null }

const published: Where = { _status: { equals: 'published' } }
/** An item belongs to a language when it has a title in that language. */
const inLang: Where = { title: { exists: true } }

export function toImg(m: number | Media | null | undefined, alt?: string | null): Img | null {
  if (!m || typeof m !== 'object' || !m.url) return null
  return {
    url: mediaUrl(m.url),
    alt: alt ?? m.alt ?? '',
    width: m.width ?? undefined,
    height: m.height ?? undefined,
  }
}

const toNews = (p: Post, lang: Lang): NewsItem => ({
  id: p.id,
  title: p.title ?? '',
  excerpt: p.excerpt ?? '',
  category: p.category,
  date: p.eventDate || p.publishedAt,
  path: newsPath(lang, p.slug ?? String(p.id), p.publishedAt),
  image: toImg(p.image),
  pinned: Boolean(p.pinned),
  highlights: (p.highlights ?? []).map((h) => ({ label: h.label, text: h.text })),
})

/** Plain text of a rich-text field, cut at a word boundary. */
export function plainText(data: unknown, max = 180): string {
  const parts: string[] = []
  const walk = (n: { text?: string; children?: unknown[]; type?: string }) => {
    if (typeof n.text === 'string') parts.push(n.text)
    n.children?.forEach((c) => walk(c as typeof n))
    if (n.type === 'paragraph' || n.type === 'heading') parts.push(' ')
  }
  const root = (data as { root?: unknown } | null)?.root
  if (root) walk(root as never)
  const t = parts.join('').replace(/\s+/g, ' ').trim()
  return t.length > max ? t.slice(0, max).replace(/\s\S*$/, '') + '…' : t
}

const toStory = (s: Story, lang: Lang): StoryItem => ({
  id: s.id,
  title: s.title ?? '',
  excerpt: plainText(s.content),
  name: s.name ?? '',
  role: s.role ?? '',
  quote: s.quote ?? '',
  category: s.category ?? null,
  date: s.publishedAt,
  path: storyPath(lang, s.slug ?? String(s.id)),
})

export const getFundraising = cache(async (): Promise<Fundraising> => {
  const payload = await getClient()
  const f = await payload.findGlobal({ slug: 'fundraising', depth: 0 })
  const raised = f.raised ?? 0
  const goal = f.goal || 1
  return {
    raised,
    goal,
    percent: Math.round((raised / goal) * 100),
    asOf: f.figuresUpdatedAt ?? f.updatedAt ?? null,
  }
})

/** News for a language, newest first. */
export const getNews = cache(async (lang: Lang, limit = 200): Promise<NewsItem[]> => {
  const payload = await getClient()
  const res = await payload.find({
    collection: 'posts',
    locale: lang,
    fallbackLocale: false,
    where: { and: [published, inLang] },
    sort: '-publishedAt',
    limit,
    depth: 1,
  })
  return res.docs.map((p) => toNews(p, lang))
})

export type NewsArticle = NewsItem & {
  content: Post['content']
  /** Language the body is written in (English items may only have a Hebrew body). */
  contentLang: Lang
  updatedAt: string
}

export const getNewsArticle = cache(
  async (lang: Lang, slug: string, ymd: [string, string, string]): Promise<NewsArticle | null> => {
    const payload = await getClient()
    const res = await payload.find({
      collection: 'posts',
      locale: lang,
      fallbackLocale: false,
      where: { and: [published, { slug: { equals: slug } }] },
      limit: 5,
      depth: 1,
    })
    const doc = res.docs.find((p) => p.title && ymdOf(p.publishedAt).join('/') === ymd.join('/'))
    if (!doc) return null
    let content = doc.content
    let contentLang: Lang = lang
    if (!content && lang === 'en') {
      const he = await payload.findByID({ collection: 'posts', id: doc.id, locale: 'he', depth: 1 })
      content = he.content
      contentLang = 'he'
    }
    return { ...toNews(doc, lang), content, contentLang, updatedAt: doc.updatedAt }
  },
)

export const getStories = cache(async (lang: Lang): Promise<StoryItem[]> => {
  const payload = await getClient()
  const res = await payload.find({
    collection: 'stories',
    locale: lang,
    fallbackLocale: false,
    where: { and: [published, inLang] },
    sort: '-publishedAt',
    limit: 500,
    depth: 0,
  })
  return res.docs.map((s) => toStory(s, lang))
})

/** Stories marked "show on the home page" that have a quote (max 3). */
export const getHomeStories = cache(async (lang: Lang): Promise<StoryItem[]> => {
  const payload = await getClient()
  const res = await payload.find({
    collection: 'stories',
    locale: lang,
    fallbackLocale: false,
    where: { and: [published, inLang, { onHome: { equals: true } }, { quote: { exists: true } }] },
    sort: '-publishedAt',
    limit: 3,
    depth: 0,
  })
  return res.docs.map((s) => toStory(s, lang))
})

export type StoryArticle = StoryItem & { content: Story['content']; contentLang: Lang; updatedAt: string }

export const getStory = cache(async (lang: Lang, slug: string): Promise<StoryArticle | null> => {
  const payload = await getClient()
  const res = await payload.find({
    collection: 'stories',
    locale: lang,
    fallbackLocale: false,
    where: { and: [published, inLang, { slug: { equals: slug } }] },
    limit: 1,
    depth: 1,
  })
  const s = res.docs[0]
  if (!s) return null
  let content = s.content
  let contentLang: Lang = lang
  if (!content && lang === 'en') {
    content = (await payload.findByID({ collection: 'stories', id: s.id, locale: 'he', depth: 1 })).content
    contentLang = 'he'
  }
  return { ...toStory(s, lang), content, contentLang, updatedAt: s.updatedAt }
})

/**
 * The other language's address of a news item or story, for the language switcher and
 * hreflang. Null when the item isn't written in that language.
 */
export const getTranslationPath = cache(
  async (collection: 'posts' | 'stories', id: number, to: Lang): Promise<string | null> => {
    const payload = await getClient()
    const doc = await payload.findByID({ collection, id, locale: to, fallbackLocale: false, depth: 0 })
    if (!doc?.title || !doc.slug) return null
    return collection === 'posts' ? newsPath(to, doc.slug, (doc as Post).publishedAt) : storyPath(to, doc.slug)
  },
)

/** Old English story URLs were /stories/<english-slug>/ – find the story by its English slug. */
export const findEnglishStoryPath = cache(async (slug: string): Promise<string | null> => {
  const s = await getStory('en', slug)
  return s?.path ?? null
})

/** Gallery photos in admin order. Captions fall back to Hebrew when no English caption was written. */
export const getGallery = cache(async (lang: Lang, onlyHome = false): Promise<Photo[]> => {
  const payload = await getClient()
  const res = await payload.find({
    collection: 'gallery',
    locale: lang,
    fallbackLocale: 'he',
    where: onlyHome ? { onHome: { equals: true } } : undefined,
    sort: '_order',
    limit: 1000,
    depth: 1,
  })
  return res.docs.flatMap((g: Gallery) => {
    const image = toImg(g.image, g.caption)
    return image ? [{ id: g.id, image, caption: g.caption ?? '', category: g.category }] : []
  })
})

export const getGalleryCount = cache(async (): Promise<number> => {
  const payload = await getClient()
  const res = await payload.count({ collection: 'gallery' })
  return res.totalDocs
})

/** Redirect rules managed in the admin (old addresses). */
export const findRedirect = cache(async (path: string): Promise<{ to: string; permanent: boolean } | null> => {
  const payload = await getClient()
  const res = await payload.find({ collection: 'redirects', where: { from: { equals: path } }, limit: 1, depth: 0 })
  const r = res.docs[0]
  return r ? { to: r.to, permanent: r.permanent !== false } : null
})
