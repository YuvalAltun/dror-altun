import type { Lang } from '../../fields/shared'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "דרורי שלנו – סיפור חייו של דרור אלטון", description: "סיפור חייו של דרור אלטון ז״ל (1994–2023): ילדות בצורית, בית הספר, הצבא, כליל וארז, הימ״מ והקרב בצומת שער הנגב ב־7 באוקטובר. במילים שלו, בתמונות ובערכים שהשאיר." },
  en: { title: "Our Dror – the life of Dror Altun", description: "The life of Dror Altun (1994–2023): childhood in Tzurit, school, the army, Clil and Erez, the Yamam and the battle at Sha’ar HaNegev junction on October 7 – in his words, photos and values." },
}

// PLACEHOLDER – to be rebuilt from wp-backup/html/דרורי-שלנו.html and en__our-dror.html
export default function OurDror({ lang }: { lang: Lang }) {
  return (
    <section className="container">
      <h1>{meta[lang].title}</h1>
    </section>
  )
}
