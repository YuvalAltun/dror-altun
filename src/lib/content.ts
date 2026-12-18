import 'server-only'

import config from '@payload-config'
import {
  convertLexicalToHTML,
  defaultHTMLConverters,
  type HTMLConvertersFunction,
} from '@payloadcms/richtext-lexical/html'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Lang } from '../fields/shared'
import type { Media, Page, Post, Story } from '../payload-types'

export const getClient = () => getPayload({ config })

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const converters: HTMLConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  upload: ({ node }) => {
    const m = node.value as Media | number
    if (!m || typeof m !== 'object' || !m.url) return ''
    const url = esc(m.url)
    const alt = esc(m.alt ?? '')
    if (m.mimeType?.startsWith('video/'))
      return `<figure class="media"><video controls preload="metadata" playsinline src="${url}"></video></figure>`
    if (m.mimeType?.startsWith('image/'))
      return `<figure class="media"><img src="${url}" alt="${alt}" loading="lazy" decoding="async"${
        m.width && m.height ? ` width="${m.width}" height="${m.height}"` : ''
      }></figure>`
    return `<p><a href="${url}" target="_blank" rel="noopener">${esc(m.filename ?? 'קובץ')}</a></p>`
  },
})
void defaultHTMLConverters

export function richTextToHTML(data: Post['content'] | Story['content']): string {
  if (!data) return ''
  return convertLexicalToHTML({ data, converters, disableContainer: true })
}

export function plainExcerpt(html: string, max = 160): string {
  const t = html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim()
  return t.length > max ? t.slice(0, max).replace(/\s\S*$/, '') + '…' : t
}

export type Resolved =
  | { kind: 'page'; doc: Page }
  | { kind: 'post'; doc: Post }
  | { kind: 'story'; doc: Story }
  | { kind: 'redirect'; to: string; permanent: boolean }
  | null

/** Resolve a public path (with trailing slash) to a document or redirect. */
export const resolvePath = cache(async (path: string): Promise<Resolved> => {
  const payload = await getClient()
  const where = { path: { equals: path }, _status: { equals: 'published' } } as const

  const page = await payload.find({ collection: 'pages', where, limit: 1, depth: 1 })
  if (page.docs[0]) return { kind: 'page', doc: page.docs[0] }

  const post = await payload.find({ collection: 'posts', where, limit: 1, depth: 2 })
  if (post.docs[0]) return { kind: 'post', doc: post.docs[0] }

  const story = await payload.find({ collection: 'stories', where, limit: 1, depth: 2 })
  if (story.docs[0]) return { kind: 'story', doc: story.docs[0] }

  const r = await payload.find({ collection: 'redirects', where: { from: { equals: path } }, limit: 1 })
  if (r.docs[0]) return { kind: 'redirect', to: r.docs[0].to, permanent: r.docs[0].permanent !== false }

  return null
})

export const getSiteSettings = cache(async () => {
  const payload = await getClient()
  return payload.findGlobal({ slug: 'site-settings', depth: 1 })
})

export function langOf(doc: { language?: string | null }): Lang {
  return doc.language === 'en' ? 'en' : 'he'
}
