import type { GlobalConfig } from 'payload'

import { revalidateSite } from '../lib/revalidate'

const html = (name: string, he: string, en: string, description?: { he: string; en: string }) => ({
  name,
  label: { he, en },
  type: 'code' as const,
  admin: { language: 'html', description, editorOptions: { wordWrap: 'on' as const, minimap: { enabled: false } } },
})

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: { he: 'הגדרות אתר', en: 'Site settings' },
  access: { read: () => true },
  hooks: { afterChange: [async () => revalidateSite(['/', '/en/home/'])] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { he: 'כותרת ותחתית (עדכונים וסיפורים)', en: 'Header & footer (news & stories)' },
          description: {
            he: 'הכותרת העליונה והתחתונה שמוצגות בעמודי כתבה ובעמודי סיפור. בעמודים הרגילים הן חלק מה-HTML של כל עמוד.',
            en: 'Header and footer shown on single news posts and stories. Regular pages carry their own header/footer in their HTML.',
          },
          fields: [
            html('headerHe', 'כותרת עליונה – עברית', 'Header – Hebrew'),
            html('footerHe', 'כותרת תחתונה – עברית', 'Footer – Hebrew'),
            html('headerEn', 'כותרת עליונה – אנגלית', 'Header – English'),
            html('footerEn', 'כותרת תחתונה – אנגלית', 'Footer – English'),
            {
              name: 'templateJs',
              label: { he: 'סקריפט לתבנית (תפריט נייד)', en: 'Template script (mobile menu)' },
              type: 'code',
              admin: { language: 'javascript', editorOptions: { wordWrap: 'on', minimap: { enabled: false } } },
            },
          ],
        },
        {
          label: { he: 'קוד באתר', en: 'Site code' },
          description: {
            he: 'קוד שנטען בכל עמוד: Google Analytics ורכיב הנגישות.',
            en: 'Code loaded on every page: Google Analytics and the accessibility widget.',
          },
          fields: [
            html('headCode', 'קוד ב-head', 'Head code'),
            html('bodyCode', 'קוד בתחילת ה-body', 'Body start code'),
          ],
        },
        {
          label: 'SEO',
          fields: [
            { name: 'siteNameHe', label: { he: 'שם האתר – עברית', en: 'Site name – Hebrew' }, type: 'text' },
            { name: 'siteNameEn', label: { he: 'שם האתר – אנגלית', en: 'Site name – English' }, type: 'text' },
            { name: 'defaultImage', label: { he: 'תמונת שיתוף ברירת מחדל', en: 'Default share image' }, type: 'upload', relationTo: 'media' },
          ],
        },
      ],
    },
  ],
}
