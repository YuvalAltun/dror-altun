import type { GlobalConfig } from 'payload'

import { revalidateSite } from '../lib/revalidate'

export const Fundraising: GlobalConfig = {
  slug: 'fundraising',
  label: { he: 'נתוני גיוס', en: 'Fundraising figures' },
  admin: {
    group: { he: 'תוכן', en: 'Content' },
    description: {
      he: 'הסכום, האחוז ומדרגות ההתקדמות מוצגים בעמוד הבית, בעמוד מעלות דרור ובעמודי התרומה – בעברית ובאנגלית. התאריך "נכון ל־" מתעדכן לבד כשמשנים את הסכומים.',
      en: 'Amount, percentage and progress steps are shown on the home, Ma’alot Dror and donation pages in both languages. The "as of" date updates automatically when the figures change.',
    },
  },
  access: { read: () => true },
  hooks: {
    beforeChange: [
      ({ data, originalDoc }) => {
        // The "as of" date shown on the site moves only when the figures themselves change.
        const changed = data.raised !== originalDoc?.raised || data.goal !== originalDoc?.goal
        const dateSetExplicitly = data.figuresUpdatedAt && data.figuresUpdatedAt !== originalDoc?.figuresUpdatedAt
        if (changed && !dateSetExplicitly) data.figuresUpdatedAt = new Date().toISOString()
        return data
      },
    ],
    afterChange: [() => revalidateSite()],
  },
  fields: [
    {
      name: 'raised',
      label: { he: 'נאסף עד כה (₪)', en: 'Raised so far (₪)' },
      type: 'number',
      required: true,
      min: 0,
    },
    {
      name: 'goal',
      label: { he: 'יעד הגיוס (₪)', en: 'Fundraising goal (₪)' },
      type: 'number',
      required: true,
      min: 1,
    },
    {
      name: 'figuresUpdatedAt',
      label: { he: 'נכון לתאריך', en: 'As of' },
      type: 'date',
      admin: {
        readOnly: true,
        description: { he: 'מתעדכן אוטומטית כשמשנים את הסכומים.', en: 'Updates automatically when the figures change.' },
      },
    },
  ],
}
