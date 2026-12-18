import type { Lang } from '../../fields/shared'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "מדיניות פרטיות", description: "מדיניות הפרטיות של אתר עמותת ״בדרכי״ ע״ש דרור אלטון: אילו נתונים נאספים, כיצד נעשה בהם שימוש וכיצד ניתן לפנות אלינו." },
  en: { title: "Privacy policy", description: "The privacy policy of the BeDarki Foundation website: what data is collected, how it is used and how to contact us." },
}

// PLACEHOLDER – to be rebuilt from wp-backup/html/מדיניות-פרטיות.html and en__privacy-policy.html
export default function Privacy({ lang }: { lang: Lang }) {
  return (
    <section className="container">
      <h1>{meta[lang].title}</h1>
    </section>
  )
}
