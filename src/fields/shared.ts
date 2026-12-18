import type { Field } from 'payload'

export type Lang = 'he' | 'en'

/** WordPress (Polylang) category ids the original page scripts filter by. */
export const WP_CATEGORY: Record<Lang, number> = { he: 28, en: 30 }

export const languageField: Field = {
  name: 'language',
  label: { he: 'שפה', en: 'Language' },
  type: 'select',
  required: true,
  defaultValue: 'he',
  options: [
    { label: 'עברית', value: 'he' },
    { label: 'English', value: 'en' },
  ],
  index: true,
  admin: { position: 'sidebar' },
}

export const slugField: Field = {
  name: 'slug',
  label: { he: 'כתובת (slug)', en: 'Slug' },
  type: 'text',
  required: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: {
      he: 'החלק בכתובת העמוד. אפשר בעברית, מילים מופרדות במקף.',
      en: 'The URL part. Hebrew is fine; separate words with hyphens.',
    },
  },
  hooks: {
    beforeValidate: [
      ({ value }) =>
        typeof value === 'string'
          ? value.trim().replace(/^\/+|\/+$/g, '').replace(/\s+/g, '-')
          : value,
    ],
  },
}

/** Full public path (with trailing slash). Computed by each collection's hook. */
export const pathField: Field = {
  name: 'path',
  label: { he: 'כתובת מלאה', en: 'Full path' },
  type: 'text',
  unique: true,
  index: true,
  admin: { position: 'sidebar', readOnly: true },
}

export const wpIdField: Field = {
  name: 'wpId',
  label: 'WordPress ID',
  type: 'number',
  index: true,
  admin: { position: 'sidebar', readOnly: true, condition: (data) => Boolean(data?.wpId) },
}

export function safeDecode(s: string): string {
  try {
    return decodeURIComponent(s)
  } catch {
    return s
  }
}
