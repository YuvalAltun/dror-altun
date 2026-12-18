import type { CollectionConfig, Field } from 'payload'

import { languageField, pathField, slugField, wpIdField } from '../fields/shared'
import { revalidateSite } from '../lib/revalidate'

export function postPath(lang: string, slug: string, date: string | Date): string {
  // Matches WordPress permalinks: /YYYY/MM/DD/slug/ (English under /en/)
  const d = new Date(date)
  const tz = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jerusalem',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d) // YYYY-MM-DD
  const [y, m, day] = tz.split('-')
  return `${lang === 'en' ? '/en' : ''}/${y}/${m}/${day}/${slug}/`
}

export const storyPath = (_lang: string, slug: string) => `/stories/${slug}/`

const commonFields = (kind: 'post' | 'story'): Field[] => [
  {
    name: 'title',
    label: { he: 'כותרת', en: 'Title' },
    type: 'text',
    required: true,
  },
  {
    name: 'content',
    label: { he: 'תוכן', en: 'Content' },
    type: 'richText',
  },
  {
    name: 'excerpt',
    label: { he: 'תקציר', en: 'Excerpt' },
    type: 'textarea',
    admin: {
      description:
        kind === 'story'
          ? { he: 'מוצג בכרטיס הסיפור ברשימה. אם ריק – נלקחת תחילת הסיפור.', en: 'Shown on the story card. If empty, the start of the story is used.' }
          : { he: 'אם ריק – נלקחת תחילת הכתבה.', en: 'If empty, the start of the post is used.' },
    },
  },
  languageField,
  slugField,
  {
    name: 'publishedAt',
    label: { he: 'תאריך פרסום', en: 'Published date' },
    type: 'date',
    required: true,
    defaultValue: () => new Date().toISOString(),
    admin: { position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } },
  },
  {
    name: 'featuredImage',
    label: { he: 'תמונה ראשית', en: 'Featured image' },
    type: 'upload',
    relationTo: 'media',
    admin: { position: 'sidebar' },
  },
  pathField,
  wpIdField,
]

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: {
    singular: { he: 'עדכון (מה חדש)', en: 'News post' },
    plural: { he: 'מה חדש', en: 'News' },
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'language', 'publishedAt', '_status'],
    preview: (doc) => (typeof doc?.path === 'string' ? doc.path : null),
  },
  defaultSort: '-publishedAt',
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  versions: { drafts: true, maxPerDoc: 20 },
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data.slug && data.publishedAt) data.path = postPath(data.language ?? 'he', data.slug, data.publishedAt)
        return data
      },
    ],
    afterChange: [async ({ doc, previousDoc }) => revalidateSite([doc.path, previousDoc?.path])],
  },
  fields: commonFields('post'),
}

export const Stories: CollectionConfig = {
  slug: 'stories',
  labels: {
    singular: { he: 'סיפור', en: 'Story' },
    plural: { he: 'סיפורים', en: 'Stories' },
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'language', 'publishedAt', '_status'],
    preview: (doc) => (typeof doc?.path === 'string' ? doc.path : null),
  },
  defaultSort: '-publishedAt',
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  versions: { drafts: true, maxPerDoc: 20 },
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data.slug) data.path = storyPath(data.language ?? 'he', data.slug)
        return data
      },
    ],
    afterChange: [async ({ doc, previousDoc }) => revalidateSite([doc.path, previousDoc?.path])],
  },
  fields: commonFields('story'),
}
