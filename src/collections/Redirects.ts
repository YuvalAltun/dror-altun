import type { CollectionConfig } from 'payload'

import { safeDecode } from '../fields/shared'

const normalize = (v: unknown) => {
  if (typeof v !== 'string') return v
  let p = safeDecode(v.trim()).replace(/^https?:\/\/(www\.)?dror-altun\.co\.il/i, '')
  if (!p.startsWith('/')) p = '/' + p
  if (!p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) p += '/'
  return p
}

export const Redirects: CollectionConfig = {
  slug: 'redirects',
  labels: {
    singular: { he: 'הפניה', en: 'Redirect' },
    plural: { he: 'הפניות', en: 'Redirects' },
  },
  admin: {
    group: { he: 'הגדרות', en: 'Settings' },
    useAsTitle: 'from',
    defaultColumns: ['from', 'to', 'permanent'],
    description: {
      he: 'הפניית כתובות ישנות (למשל מהאתר הקודם) לכתובות חדשות.',
      en: 'Send old URLs (e.g. from the previous site) to new ones.',
    },
  },
  fields: [
    {
      name: 'from',
      label: { he: 'מכתובת', en: 'From' },
      type: 'text',
      required: true,
      unique: true,
      index: true,
      hooks: { beforeValidate: [({ value }) => normalize(value)] },
    },
    {
      name: 'to',
      label: { he: 'לכתובת', en: 'To' },
      type: 'text',
      required: true,
    },
    {
      name: 'permanent',
      label: { he: 'קבועה (301)', en: 'Permanent (301)' },
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
