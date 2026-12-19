import Image from 'next/image'

import type { Lang } from '../../fields/shared'
import { DonateLinks } from '../components/Header'
import { WhatsAppIcon } from '../components/Icons'
import { LINKS } from '../i18n'
import styles from './DonorPortfolio.module.css'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "תיק תורם – מעלות דרור", description: "כל מה שצריך לדעת כדי לתרום להקמת ״מעלות דרור״: החזון, התכנון, התקציב ודרכי התרומה, כולל תיק התורם המלא להורדה (PDF)." },
  en: { title: "Donor portfolio – Ma’alot Dror", description: "Everything you need to know to support building Ma’alot Dror: the vision, the plans, the budget and how to give – including the full donor portfolio (PDF)." },
}

const COVER = '/images/2026/05/Screenshot-2026-05-31-183529-e1780243020804.png'
const PDF: Record<Lang, string> = {
  he: encodeURI('/images/2026/05/תיק-תורם-מעלות-דרור-בעברית-עם-אמדן.pdf'),
  en: '/images/2026/06/Maalot-Dror-Donor-Portfolio.pdf',
}
const RENDERING = 'https://www.youtube-nocookie.com/embed/LuRpK44wl4o?rel=0&start=137'
const PHONE = { he: '058-4987243', en: '+972-58-4987243', tel: '+972584987243' }

const T = {
  he: {
    h1: 'תיק תורם – מעלות דרור',
    lead: 'כל מה שצריך לדעת כדי לתרום להקמת האתר: החזון, התכנון, התקציב ודרכי התרומה.',
    download: 'להורדת תיק התורם (PDF)',
    coverAlt: 'תיק תורם – מעלות דרור',
    insideH2: 'מה בתיק',
    inside: [
      ['החזון', 'אתר הנצחה, חינוך וקהילה על שלוחה סלעית בצורית, בהשראת ערכיו של דרור.'],
      ['התכנון', 'הדמיית האתר: שבילים, מפלסים, חצרות ופינות ישיבה המשתלבים בנוף.'],
      ['התקציב', 'פירוט העלויות להקמה: 1,780,000 ₪, ללא הוצאות שכר.'],
      ['איך תורמים', 'תרומה מקוונת, העברה בנקאית ופרטי קשר לתרומות גדולות והנצחה.'],
    ],
    renderingTitle: 'הדמיית מעלות דרור',
    askH2: 'שאלות על תרומה?',
    ask: 'נשמח לדבר:',
    tax: 'בקשה לאישור סעיף 46 (זיכוי מס לתורמים) הוגשה לרשות המסים במאי 2026.',
  },
  en: {
    h1: 'Donor portfolio – Ma’alot Dror',
    lead: 'Everything you need to know to support building the site: the vision, the plans, the budget and how to give.',
    download: 'Download the donor portfolio (PDF)',
    coverAlt: 'Donor portfolio – Ma’alot Dror',
    insideH2: 'What’s inside',
    inside: [
      ['The vision', 'A memorial, education and community site on a rocky ridge in Tzurit, inspired by Dror’s values.'],
      ['The plans', 'A rendering of the site: trails, levels, courtyards and seating that blend into the landscape.'],
      ['The budget', 'The full cost of building it: ₪1,780,000, with no salaries.'],
      ['How to give', 'Online donation, bank transfer, and contacts for major gifts and dedications.'],
    ],
    renderingTitle: 'Ma’alot Dror rendering',
    askH2: 'Questions about giving?',
    ask: 'We’d love to talk:',
    tax: 'An application for Section 46 status (tax credit for donors) was submitted to the Israel Tax Authority in May 2026.',
  },
} satisfies Record<Lang, unknown>

const DownloadIcon = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden focusable={false}>
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
)

export default function DonorPortfolio({ lang }: { lang: Lang }) {
  const tx = T[lang]
  return (
    <>
      {/* Intro */}
      <section className={styles.intro} aria-labelledby="dp-title">
        <div className={`container ${styles.introGrid}`}>
          <div className="hero-text">
            <h1 id="dp-title" className={`blaze ${styles.h1}`}>
              {tx.h1}
            </h1>
            <p className={styles.lead}>{tx.lead}</p>
            <div className={styles.actions}>
              <a className={`btn ${styles.download}`} href={PDF[lang]}>
                <DownloadIcon />
                {tx.download}
              </a>
              <DonateLinks lang={lang} />
            </div>
          </div>
          <a className={styles.cover} href={PDF[lang]} aria-label={tx.download}>
            <Image src={COVER} alt={tx.coverAlt} width={981} height={568} sizes="(max-width: 820px) 100vw, 590px" priority />
          </a>
        </div>
      </section>

      {/* What's inside */}
      <section id="inside" className={styles.inside}>
        <div className={`container ${styles.insideGrid}`}>
          <div>
            <h2 className={styles.h2}>{tx.insideH2}</h2>
            <dl className={styles.list}>
              {tx.inside.map(([term, text]) => (
                <div key={term} className={styles.item}>
                  <dt>{term}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className={styles.figure}>
            <div className={styles.video}>
              <iframe
                src={RENDERING}
                title={tx.renderingTitle}
                loading="lazy"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
          </figure>
        </div>
      </section>

      {/* Contact */}
      <section id="questions" className={styles.ask}>
        <div className={`container ${styles.askInner}`}>
          <div>
            <h2 className={styles.h2sm}>{tx.askH2}</h2>
            <address className={styles.contact}>
              {tx.ask}{' '}
              <a href={`tel:${PHONE.tel}`} dir="ltr">
                {PHONE[lang]}
              </a>
              ,{' '}
              <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
            </address>
            <p className={styles.tax}>{tx.tax}</p>
          </div>
          <a className={styles.whatsapp} href={LINKS.whatsapp}>
            <WhatsAppIcon />
            <span>WhatsApp</span>
          </a>
        </div>
      </section>
    </>
  )
}
