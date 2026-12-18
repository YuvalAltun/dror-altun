import type { Lang } from '../../fields/shared'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "משפחה וחברים מספרים על דרור", description: "מילים שנכתבו ונאמרו על דרור אלטון – באזכרות, במכתבים ובזיכרונות של משפחה, חברים ולוחמים מהיחידה. יש לכם סיפור על דרור? שתפו אותנו." },
  en: { title: "Family & Friends Share – stories about Dror Altun", description: "Words written and spoken about Dror Altun – at memorials, in letters and in the memories of family, friends and fellow fighters. Have a story about Dror? Share it with us." },
}

// PLACEHOLDER – to be rebuilt from wp-backup/html/משפחה-וחברים-מספרים.html and en__family-and-friends-share-stories.html
export default function Stories({ lang }: { lang: Lang }) {
  return (
    <section className="container">
      <h1>{meta[lang].title}</h1>
    </section>
  )
}
