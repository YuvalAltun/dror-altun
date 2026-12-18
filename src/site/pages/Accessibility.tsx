import type { Lang } from '../../fields/shared'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "הצהרת נגישות", description: "הצהרת הנגישות של אתר עמותת ״בדרכי״ ע״ש דרור אלטון: רמת הנגישות באתר, התאמות שבוצעו ופרטי רכז הנגישות." },
  en: { title: "Accessibility statement", description: "The accessibility statement of the BeDarki Foundation website: accessibility level, adjustments made and how to contact the accessibility coordinator." },
}

// PLACEHOLDER – to be rebuilt from wp-backup/html/הצהרת-נגישות.html and en__accessibility-statement.html
export default function Accessibility({ lang }: { lang: Lang }) {
  return (
    <section className="container">
      <h1>{meta[lang].title}</h1>
    </section>
  )
}
