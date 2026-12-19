import type { Lang } from '../../fields/shared'
import { STORY_CATEGORIES, filterChips } from '../categories'
import { MailIcon, WhatsAppIcon } from '../components/Icons'
import { StoryGrid, type StoryCard } from '../components/StoryGrid'
import { getStories } from '../data'
import { LINKS, t } from '../i18n'
import { encodePath } from '../urls'
import styles from './Stories.module.css'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "משפחה וחברים מספרים על דרור", description: "מילים שנכתבו ונאמרו על דרור אלטון – באזכרות, במכתבים ובזיכרונות של משפחה, חברים ולוחמים מהיחידה. יש לכם סיפור על דרור? שתפו אותנו." },
  en: { title: "Family & Friends Share – stories about Dror Altun", description: "Words written and spoken about Dror Altun – at memorials, in letters and in the memories of family, friends and fellow fighters. Have a story about Dror? Share it with us." },
}

const T = {
  he: {
    h1: 'משפחה וחברים מספרים',
    lead: 'מילים שנכתבו ונאמרו על דרור – באזכרות, במכתבים ובזיכרונות של מי שזכו להכיר אותו.',
    shareCta: 'שתפו סיפור משלכם',
    storiesHeading: 'הסיפורים',
    filter: 'סינון סיפורים',
    shareH2: 'יש לכם סיפור על דרורי שלנו?',
    shareP: 'נשמח לשמוע אותו. אחרי בדיקה של המשפחה, הסיפור יעלה לאתר.',
    byMail: 'שליחת הסיפור במייל',
    byWhatsapp: 'שליחה בוואטסאפ',
    mailSubject: 'סיפור על דרור לאתר',
    whatsappText: 'שלום, יש לי סיפור על דרור שאשמח לשתף באתר:',
  },
  en: {
    h1: 'Family & Friends Share',
    lead: 'Words written and spoken about Dror – at memorials, in letters and in the memories of those lucky enough to know him.',
    shareCta: 'Share your own story',
    storiesHeading: 'The stories',
    filter: 'Filter stories',
    shareH2: 'Have a story about our Drori?',
    shareP: 'We’d love to hear it. After the family reviews it, your story will be published on the site.',
    byMail: 'Send your story by email',
    byWhatsapp: 'Send on WhatsApp',
    mailSubject: 'A story about Dror for the website',
    whatsappText: 'Hello, I have a story about Dror I would like to share on the site:',
  },
} as const

const catOrder = (c: string | null) => {
  const i = STORY_CATEGORIES.findIndex((x) => x.value === c)
  return i < 0 ? STORY_CATEGORIES.length : i
}

/** Wrap a quote in quotation marks (״…״ / “…”) unless the text already has them. */
function quoted(q: string, lang: Lang) {
  if (/^["“״]/.test(q)) return q
  return lang === 'he' ? `״${q}״` : `“${q}”`
}

export default async function Stories({ lang }: { lang: Lang }) {
  const tx = T[lang]
  const stories = await getStories(lang)
  // Quote cards first, grouped by category (family, unit, friends) as in the original; then the rest.
  const withQuote = stories.filter((s) => s.quote).sort((a, b) => catOrder(a.category) - catOrder(b.category))
  const without = stories.filter((s) => !s.quote)
  const items: StoryCard[] = [...withQuote, ...without].map((s) => ({
    id: s.id,
    category: s.category,
    title: s.title,
    name: s.name,
    role: s.role,
    quote: s.quote ? quoted(s.quote.trim(), lang) : '',
    excerpt: s.excerpt,
    href: encodePath(s.path),
  }))

  const mailto = `mailto:${LINKS.email}?subject=${encodeURIComponent(tx.mailSubject)}`
  const whatsapp = `${LINKS.whatsapp}?text=${encodeURIComponent(tx.whatsappText)}`

  return (
    <>
      <section className={styles.intro} aria-labelledby="stories-title">
        <div className={`container ${styles.introInner}`}>
          <div className={styles.introText}>
            <h1 id="stories-title" className={`blaze ${styles.h1}`}>
              {tx.h1}
            </h1>
            <p className={styles.lead}>{tx.lead}</p>
          </div>
          <a className={`btn ${styles.shareCta}`} href="#share">
            {tx.shareCta}
          </a>
        </div>
      </section>

      <section id="stories" className={styles.stories} aria-labelledby="stories-list-title">
        <div className="container">
          <h2 id="stories-list-title" className="visually-hidden">
            {tx.storiesHeading}
          </h2>
          <StoryGrid chips={filterChips(STORY_CATEGORIES, lang)} items={items} filterLabel={tx.filter} readLabel={t('readMore', lang)} />
        </div>
      </section>

      <section id="share" className={`topo ${styles.share}`} aria-labelledby="share-title">
        <div className={styles.shareInner}>
          <h2 id="share-title" className={styles.shareTitle}>
            {tx.shareH2}
          </h2>
          <p className={styles.shareText}>{tx.shareP}</p>
          <div className={styles.shareLinks}>
            <a className="btn btn-gold btn-lg" href={mailto}>
              <MailIcon /> {tx.byMail}
            </a>
            <a className="btn btn-ghost-light btn-lg" href={whatsapp} target="_blank" rel="noopener">
              <WhatsAppIcon /> {tx.byWhatsapp}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
