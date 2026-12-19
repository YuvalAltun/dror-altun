import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {
    singular: { he: 'קובץ מדיה', en: 'Media' },
    plural: { he: 'מדיה', en: 'Media' },
  },
  access: {
    read: () => true,
  },
  admin: {
    group: { he: 'תוכן', en: 'Content' },
    defaultColumns: ['filename', 'alt', 'mimeType', 'updatedAt'],
  },
  fields: [
    {
      name: 'alt',
      label: { he: 'טקסט חלופי (לנגישות)', en: 'Alt text (accessibility)' },
      type: 'text',
    },
    {
      // Path of the file on the previous site (e.g. 2025/05/photo.jpg) so old links keep working.
      name: 'legacyPath',
      label: { he: 'נתיב באתר הקודם', en: 'Path on the previous site' },
      type: 'text',
      index: true,
      admin: { readOnly: true, condition: (data) => Boolean(data?.legacyPath) },
    },
  ],
  upload: {
    mimeTypes: ['image/*', 'video/*', 'application/pdf'],
  },
}
