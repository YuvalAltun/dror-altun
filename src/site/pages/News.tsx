import type { Lang } from '../../fields/shared'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "מה חדש – עדכונים מעמותת בדרכי ומעלות דרור", description: "עדכונים מהשטח ומהקהילה: התקדמות הקמת ״מעלות דרור״, אירועי הנצחה, פעילות העמותה ודרור בתקשורת." },
  en: { title: "What’s new – updates from BeDarki and Ma’alot Dror", description: "Updates from the site and the community: progress on building Ma’alot Dror, memorial events, the foundation’s activities and Dror in the media." },
}

// PLACEHOLDER – to be rebuilt from wp-backup/html/מה-חדש.html and en__whats-new.html
export default function News({ lang }: { lang: Lang }) {
  return (
    <section className="container">
      <h1>{meta[lang].title}</h1>
    </section>
  )
}
