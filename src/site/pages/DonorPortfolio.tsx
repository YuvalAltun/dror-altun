import type { Lang } from '../../fields/shared'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "תיק תורם – מעלות דרור", description: "כל מה שצריך לדעת כדי לתרום להקמת ״מעלות דרור״: החזון, התכנון, התקציב ודרכי התרומה, כולל תיק התורם המלא להורדה (PDF)." },
  en: { title: "Donor portfolio – Ma’alot Dror", description: "Everything you need to know to support building Ma’alot Dror: the vision, the plans, the budget and how to give – including the full donor portfolio (PDF)." },
}

// PLACEHOLDER – to be rebuilt from wp-backup/html/תיק-תורם.html and en__donor-portfolio.html
export default function DonorPortfolio({ lang }: { lang: Lang }) {
  return (
    <section className="container">
      <h1>{meta[lang].title}</h1>
    </section>
  )
}
