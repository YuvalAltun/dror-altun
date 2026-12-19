import type { CollectionConfig, Field } from 'payload'

import { publishedAtField, slugField, wpIdField, type Lang } from '../fields/shared'
import { revalidateSite } from '../lib/revalidate'
import { NEWS_CATEGORIES, STORY_CATEGORIES, selectOptions } from '../site/categories'
import { newsPath, storyPath } from '../site/urls'

const SHOWN_IN_LANGUAGE = {
  he: 'הפריט מופיע בכל שפה שבה מולאה לו כותרת. כדי שיופיע גם באנגלית – עברו ללשונית English (בראש העמוד) ומלאו כותרת.',
  en: 'An item appears in each language that has a title. To show it in Hebrew too, switch the locale at the top and fill in a title.',
}

const title: Field = {
  name: 'title',
  label: { he: 'כותרת', en: 'Title' },
  type: 'text',
  localized: true,
  admin: { description: SHOWN_IN_LANGUAGE },
}

const content: Field = {
  name: 'content',
  label: { he: 'תוכן', en: 'Content' },
  type: 'richText',
  localized: true,
  admin: {
    description: {
      he: 'אפשר להוסיף תמונות וסרטונים עם הכפתור + או בהקלדת /',
      en: 'Add images and videos with the + button or by typing /',
    },
  },
}

const previewPath =
  (kind: 'news' | 'story') =>
  (doc: Record<string, unknown>, { locale }: { locale: string }): string | null => {
    const lang = (locale === 'en' ? 'en' : 'he') as Lang
    const slug = typeof doc.slug === 'string' ? doc.slug : null
    if (!slug) return null
    if (kind === 'story') return storyPath(lang, slug)
    return typeof doc.publishedAt === 'string' ? newsPath(lang, slug, doc.publishedAt) : null
  }

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: {
    singular: { he: 'עדכון', en: 'News item' },
    plural: { he: 'מה חדש', en: 'News' },
  },
  admin: {
    group: { he: 'תוכן', en: 'Content' },
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt', '_status'],
    description: {
      he: 'עדכונים לעמוד "מה חדש" ולעמוד הבית. שלושת העדכונים האחרונים מוצגים בעמוד הבית.',
      en: 'Updates for the "What’s new" page and the home page (the latest three are shown there).',
    },
    preview: previewPath('news'),
  },
  defaultSort: '-publishedAt',
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  versions: { drafts: true, maxPerDoc: 20 },
  hooks: { afterChange: [() => revalidateSite()], afterDelete: [() => revalidateSite()] },
  fields: [
    title,
    {
      name: 'excerpt',
      label: { he: 'תקציר', en: 'Summary' },
      type: 'textarea',
      localized: true,
      admin: {
        description: {
          he: 'משפט או שניים שמוצגים ברשימת העדכונים ובשיתוף ברשתות.',
          en: 'One or two sentences shown in the news list and when shared.',
        },
      },
    },
    content,
    publishedAtField,
    {
      name: 'eventDate',
      label: { he: 'תאריך האירוע (אם שונה מתאריך הפרסום)', en: 'Event date (if different from the publish date)' },
      type: 'date',
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayOnly', displayFormat: 'd.M.yyyy' },
        description: { he: 'זה התאריך שיוצג באתר.', en: 'This is the date shown on the site.' },
      },
    },
    {
      name: 'category',
      label: { he: 'נושא', en: 'Topic' },
      type: 'select',
      required: true,
      defaultValue: 'site',
      options: selectOptions(NEWS_CATEGORIES),
      admin: { position: 'sidebar' },
    },
    {
      name: 'image',
      label: { he: 'תמונה', en: 'Image' },
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'image' } },
      admin: { position: 'sidebar', description: { he: 'מוצגת בכרטיס העדכון.', en: 'Shown on the news card.' } },
    },
    {
      name: 'pinned',
      label: { he: 'עדכון מרכזי (מוצג ראשון בעמוד "מה חדש")', en: 'Highlight (shown first on “What’s new”)' },
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'highlights',
      label: { he: 'נקודות עיקריות', en: 'Key points' },
      labels: { singular: { he: 'נקודה', en: 'Point' }, plural: { he: 'נקודות', en: 'Points' } },
      type: 'array',
      localized: true,
      admin: {
        condition: (data) => Boolean(data?.pinned),
        description: {
          he: 'מוצגות בתיבת העדכון המרכזי בעמוד "מה חדש" (למשל: "גיוס" – "קמפיין אוקטובר גייס…").',
          en: 'Shown in the highlighted box on “What’s new”.',
        },
      },
      fields: [
        { name: 'label', label: { he: 'כותרת קצרה', en: 'Short label' }, type: 'text', required: true },
        { name: 'text', label: { he: 'טקסט', en: 'Text' }, type: 'textarea', required: true },
      ],
    },
    slugField,
    wpIdField,
  ],
}

export const Stories: CollectionConfig = {
  slug: 'stories',
  labels: {
    singular: { he: 'סיפור', en: 'Story' },
    plural: { he: 'משפחה וחברים מספרים', en: 'Family & friends share' },
  },
  admin: {
    group: { he: 'תוכן', en: 'Content' },
    useAsTitle: 'title',
    defaultColumns: ['title', 'name', 'category', 'publishedAt', '_status'],
    description: {
      he: 'סיפורים, הספדים ומילים לזכרו של דרור.',
      en: 'Stories, eulogies and words in Dror’s memory.',
    },
    preview: previewPath('story'),
  },
  defaultSort: '-publishedAt',
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  versions: { drafts: true, maxPerDoc: 20 },
  hooks: { afterChange: [() => revalidateSite()], afterDelete: [() => revalidateSite()] },
  fields: [
    title,
    {
      type: 'row',
      fields: [
        {
          name: 'name',
          label: { he: 'מי מספר/ת', en: 'Told by' },
          type: 'text',
          localized: true,
          admin: { width: '50%', description: { he: 'למשל: כליל', en: 'e.g. Clil' } },
        },
        {
          name: 'role',
          label: { he: 'הקשר לדרור', en: 'Relation to Dror' },
          type: 'text',
          localized: true,
          admin: { width: '50%', description: { he: 'למשל: אשתו של דרור', en: 'e.g. Dror’s wife' } },
        },
      ],
    },
    {
      name: 'quote',
      label: { he: 'ציטוט נבחר', en: 'Highlighted quote' },
      type: 'textarea',
      localized: true,
      admin: {
        description: {
          he: 'משפט מתוך הסיפור שמוצג בכרטיס (בלי מירכאות).',
          en: 'A sentence from the story shown on its card (without quotation marks).',
        },
      },
    },
    content,
    publishedAtField,
    {
      name: 'category',
      label: { he: 'קבוצה', en: 'Group' },
      type: 'select',
      options: selectOptions(STORY_CATEGORIES),
      admin: { position: 'sidebar' },
    },
    {
      name: 'onHome',
      label: { he: 'להציג בעמוד הבית', en: 'Show on the home page' },
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: { he: 'עד שלושה סיפורים עם ציטוט.', en: 'Up to three stories with a quote.' } },
    },
    slugField,
    wpIdField,
  ],
}
