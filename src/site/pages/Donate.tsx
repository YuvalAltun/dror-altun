import type { Lang } from '../../fields/shared'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "תרומה למעלות דרור – ״אני בא, אחי״", description: "עזרו לנו להקים את ״מעלות דרור״, אתר ההנצחה של לוחם הימ״מ דרור אלטון ז״ל בצורית. תרומה מהירה או תרומה עם אפשרות לזיכוי מס." },
  en: { title: "Donate to Ma’alot Dror – “I’m coming, brother”", description: "Help us build Ma’alot Dror, the memorial site for Yamam fighter Dror Altun in Tzurit, Galilee. Give quickly, or donate with a tax-receipt option." },
}

// PLACEHOLDER – to be rebuilt from wp-backup/html/donate.html and en__give.html
export default function Donate({ lang }: { lang: Lang }) {
  return (
    <section className="container">
      <h1>{meta[lang].title}</h1>
    </section>
  )
}
