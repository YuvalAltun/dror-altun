import type { Field } from 'payload'

export type Lang = 'he' | 'en'
export const LANGS: Lang[] = ['he', 'en']

export function safeDecode(s: string): string {
  try {
    return decodeURIComponent(s)
  } catch {
    return s
  }
}

/** URL slug from a title: keeps Hebrew and Latin letters and digits, hyphen-separated. */
export function slugify(title: string): string {
  return title
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[״׳"'`’‘“”]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

/** Localized slug, generated from the title of the same language when left empty. */
export const slugField: Field = {
  name: 'slug',
  label: { he: 'כתובת (slug)', en: 'Slug' },
  type: 'text',
  localized: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: {
      he: 'נוצרת אוטומטית מהכותרת. אפשר לשנות.',
      en: 'Generated from the title. You can change it.',
    },
  },
  hooks: {
    beforeValidate: [
      ({ value, siblingData }) => {
        if (typeof value === 'string' && value.trim()) return slugify(safeDecode(value))
        return typeof siblingData?.title === 'string' && siblingData.title ? slugify(siblingData.title) : value
      },
    ],
  },
}

export const wpIdField: Field = {
  name: 'wpId',
  label: 'WordPress ID',
  type: 'number',
  index: true,
  admin: { position: 'sidebar', readOnly: true, condition: (data) => Boolean(data?.wpId) },
}

export const publishedAtField: Field = {
  name: 'publishedAt',
  label: { he: 'תאריך', en: 'Date' },
  type: 'date',
  required: true,
  index: true,
  defaultValue: () => new Date().toISOString(),
  admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly', displayFormat: 'd.M.yyyy' } },
}
