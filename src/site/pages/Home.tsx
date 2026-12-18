import type { Lang } from '../../fields/shared'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "בדרכי – זוכרים את דרור אלטון ז״ל, לוחם הימ״מ", description: "אתר ההנצחה של רס״מ דרור אלטון ז״ל, לוחם הימ״מ מצורית שנפל ב־7 באוקטובר 2023. סיפור חייו, סיפורים של משפחה וחברים, והקמת ״מעלות דרור״ – אתר הנצחה וחינוך בגליל." },
  en: { title: "BeDarki – Remembering Dror Altun, Yamam fighter", description: "In memory of SFC Dror Altun, a Yamam fighter from Tzurit who fell on October 7, 2023. His life story, words from family and friends, and Ma’alot Dror – a memorial and education site in the Galilee." },
}

// PLACEHOLDER – to be rebuilt from wp-backup/html/index.html and en__home.html
export default function Home({ lang }: { lang: Lang }) {
  return (
    <section className="container">
      <h1>{meta[lang].title}</h1>
    </section>
  )
}
