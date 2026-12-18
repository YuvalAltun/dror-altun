import type { Lang } from '../../fields/shared'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "מעלות דרור – אתר הנצחה, חינוך וקהילה בצורית", description: "״מעלות דרור״ – אתר הנצחה, חינוך וקהילה על שלוחה סלעית בצורית שבגליל: מה יהיה באתר, שלבי ההקמה, לאן הולכת התרומה והוראות הגעה." },
  en: { title: "Ma’alot Dror – memorial, education and community site in Tzurit", description: "Ma’alot Dror is a memorial, education and community site on a rocky ridge in Tzurit, Galilee: what it will hold, construction progress, where donations go and directions." },
}

// PLACEHOLDER – to be rebuilt from wp-backup/html/אתר-ההנצחה.html and en__memorial-site.html
export default function MemorialSite({ lang }: { lang: Lang }) {
  return (
    <section className="container">
      <h1>{meta[lang].title}</h1>
    </section>
  )
}
