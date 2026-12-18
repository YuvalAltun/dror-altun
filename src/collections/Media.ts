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
      // Original WordPress URL path (e.g. 2025/05/photo.jpg) so old links keep working.
      name: 'wpPath',
      label: 'WordPress path',
      type: 'text',
      index: true,
      admin: { readOnly: true, condition: (data) => Boolean(data?.wpPath) },
    },
  ],
  upload: {
    mimeTypes: ['image/*', 'video/*', 'application/pdf'],
  },
}
