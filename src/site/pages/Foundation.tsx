import type { Lang } from '../../fields/shared'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "עמותת ״בדרכי״ ע״ש דרור אלטון – אודות וצור קשר", description: "עמותת ״בדרכי״ הוקמה להנצחת לוחם הימ״מ רס״מ דרור אלטון ז״ל ולהנחלת ערכיו – אומץ, מסירות ונתינה. מטרות העמותה, פעילותה ודרכי יצירת קשר." },
  en: { title: "The BeDarki Foundation in memory of Dror Altun – about & contact", description: "The BeDarki Foundation commemorates Yamam fighter SFC Dror Altun and passes on his values – courage, dedication and giving. Its goals, activities and how to get in touch." },
}

// PLACEHOLDER – to be rebuilt from wp-backup/html/העמותה.html and en__the-foundation.html
export default function Foundation({ lang }: { lang: Lang }) {
  return (
    <section className="container">
      <h1>{meta[lang].title}</h1>
    </section>
  )
}
