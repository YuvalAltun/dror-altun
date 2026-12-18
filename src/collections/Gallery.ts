import type { CollectionConfig } from 'payload'

import { revalidateSite } from '../lib/revalidate'
import { GALLERY_CATEGORIES, selectOptions } from '../site/categories'

export const Gallery: CollectionConfig = {
  slug: 'gallery',
  labels: {
    singular: { he: 'תמונה בגלריה', en: 'Gallery photo' },
    plural: { he: 'גלריה', en: 'Gallery' },
  },
  // Drag-and-drop ordering in the list view; the site shows photos in this order.
  orderable: true,
  admin: {
    group: { he: 'תוכן', en: 'Content' },
    useAsTitle: 'caption',
    defaultColumns: ['image', 'caption', 'category', 'onHome'],
    description: {
      he: 'התמונות בגלריה בעמוד "דרורי שלנו". גררו שורות כדי לשנות את הסדר. תמונות שמסומנות "בעמוד הבית" מוצגות גם ברצועת "רגעים".',
      en: 'Photos in the “Our Dror” gallery. Drag rows to reorder. Photos marked “On the home page” also appear in the “Moments” strip.',
    },
  },
  access: { read: () => true },
  hooks: { afterChange: [() => revalidateSite()], afterDelete: [() => revalidateSite()] },
  fields: [
    {
      name: 'image',
      label: { he: 'תמונה', en: 'Photo' },
      type: 'upload',
      relationTo: 'media',
      required: true,
      filterOptions: { mimeType: { contains: 'image' } },
    },
    {
      name: 'caption',
      label: { he: 'כיתוב', en: 'Caption' },
      type: 'text',
      localized: true,
      admin: { description: { he: 'מוצג על התמונה ומשמש גם כתיאור לנגישות.', en: 'Shown on the photo and used as its accessible description.' } },
    },
    {
      name: 'category',
      label: { he: 'קטגוריה', en: 'Category' },
      type: 'select',
      required: true,
      options: selectOptions(GALLERY_CATEGORIES),
      admin: { position: 'sidebar' },
    },
    {
      name: 'onHome',
      label: { he: 'בעמוד הבית', en: 'On the home page' },
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
  ],
}
