import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: { he: 'משתמש', en: 'User' },
    plural: { he: 'משתמשים', en: 'Users' },
  },
  admin: {
    group: { he: 'הגדרות', en: 'Settings' },
    useAsTitle: 'email',
  },
  auth: true,
  fields: [
    {
      name: 'name',
      label: { he: 'שם', en: 'Name' },
      type: 'text',
    },
  ],
}
