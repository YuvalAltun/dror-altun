import type { CollectionConfig } from 'payload'

import { languageField, pathField, slugField, wpIdField } from '../fields/shared'
import { revalidateSite } from '../lib/revalidate'

export function pagePath(lang: string, slug: string, isHome?: boolean | null): string {
  if (isHome) return lang === 'en' ? '/en/home/' : '/'
  return lang === 'en' ? `/en/${slug}/` : `/${slug}/`
}

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: {
    singular: { he: 'עמוד', en: 'Page' },
    plural: { he: 'עמודים', en: 'Pages' },
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'language', 'path', '_status', 'updatedAt'],
    listSearchableFields: ['title', 'slug'],
    preview: (doc) => (typeof doc?.path === 'string' ? doc.path : null),
  },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  versions: {
    drafts: true,
    maxPerDoc: 30,
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data.slug || data.isHome) data.path = pagePath(data.language ?? 'he', data.slug, data.isHome)
        return data
      },
    ],
    afterChange: [
      async ({ doc, previousDoc }) => {
        await revalidateSite([doc.path, previousDoc?.path])
      },
    ],
  },
  fields: [
    {
      name: 'title',
      label: { he: 'כותרת', en: 'Title' },
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: { he: 'תוכן העמוד (HTML)', en: 'Page content (HTML)' },
          description: {
            he: 'העמוד כולו, כולל הכותרת העליונה והתחתונה, כפי שעוצב באתר הקודם. שינויי טקסט – חפשו את הטקסט וערכו אותו בזהירות.',
            en: 'The whole page, including header and footer, as designed on the old site. To change text, find it and edit carefully.',
          },
          fields: [
            {
              name: 'html',
              label: 'HTML',
              type: 'code',
              required: true,
              admin: { language: 'html', editorOptions: { wordWrap: 'on', minimap: { enabled: false } } },
            },
          ],
        },
        {
          label: { he: 'סקריפטים', en: 'Scripts' },
          description: {
            he: 'JavaScript שרץ בעמוד (תפריט נייד, חדשות אחרונות, מד הגיוס). בדרך כלל אין צורך לגעת.',
            en: 'JavaScript that runs on the page (mobile menu, latest news, fundraising meter). Usually no need to touch.',
          },
          fields: [
            {
              name: 'js',
              label: 'JavaScript',
              type: 'code',
              admin: { language: 'javascript', editorOptions: { wordWrap: 'on', minimap: { enabled: false } } },
            },
          ],
        },
      ],
    },
    languageField,
    slugField,
    {
      name: 'isHome',
      label: { he: 'עמוד הבית של השפה', en: 'Home page for this language' },
      type: 'checkbox',
      admin: { position: 'sidebar' },
    },
    {
      name: 'translation',
      label: { he: 'העמוד המקביל בשפה השנייה', en: 'Translation of this page' },
      type: 'relationship',
      relationTo: 'pages',
      admin: { position: 'sidebar' },
    },
    pathField,
    wpIdField,
  ],
}
