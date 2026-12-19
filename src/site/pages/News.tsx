import Image from 'next/image'
import Link from 'next/link'

import type { Lang } from '../../fields/shared'
import { NEWS_CATEGORIES, filterChips } from '../categories'
import { NewsList, type NewsListItem } from '../components/NewsList'
import { DonateLinks } from '../components/Header'
import { getNews } from '../data'
import { LINKS, formatDate, t } from '../i18n'
import { encodePath } from '../urls'
import styles from './News.module.css'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "מה חדש – עדכונים מעמותת בדרכי ומעלות דרור", description: "עדכונים מהשטח ומהקהילה: התקדמות הקמת ״מעלות דרור״, אירועי הנצחה, פעילות העמותה ודרור בתקשורת." },
  en: { title: "What’s new – updates from BeDarki and Ma’alot Dror", description: "Updates from the site and the community: progress on building Ma’alot Dror, memorial events, the foundation’s activities and Dror in the media." },
}

const T = {
  he: {
    h1: 'מה חדש',
    lead: 'מהשטח, מהקהילה, ומכל מי שממשיך את הדרך של דרור.',
    latest: 'הסיכום האחרון',
    featuredCta: 'לסיכום המלא',
    updatesHeading: 'כל העדכונים',
    filter: 'סינון עדכונים',
    newLabel: 'עדכון חדש',
    followH2: 'רוצים לשמוע ראשונים?',
    followP: 'עקבו אחרינו, ושלחו לנו עדכונים על פעילות לזכר דרור.',
  },
  en: {
    h1: 'What’s new',
    lead: 'From the site, from the community, and from everyone carrying Dror’s way forward.',
    latest: 'Latest summary',
    featuredCta: 'Read the full summary',
    updatesHeading: 'All updates',
    filter: 'Filter updates',
    newLabel: 'New',
    followH2: 'Want to hear first?',
    followP: 'Follow us, and send us news of activities in Dror’s memory.',
  },
} as const

export default async function News({ lang }: { lang: Lang }) {
  const tx = T[lang]
  const news = await getNews(lang)
  const featured = news.find((n) => n.pinned) ?? null
  const rest = news.filter((n) => n !== featured)
  const labels = Object.fromEntries(NEWS_CATEGORIES.map((c) => [c.value, c[lang]]))

  const items: NewsListItem[] = rest.map((n) => ({
    id: n.id,
    category: n.category,
    categoryLabel: labels[n.category] ?? tx.newLabel,
    date: n.date,
    dateText: formatDate(n.date, lang),
    title: n.title,
    excerpt: n.excerpt,
    href: encodePath(n.path),
    image: n.image ? { url: n.image.url, alt: n.image.alt } : null,
  }))

  return (
    <>
      <section className={styles.intro} aria-labelledby="news-title">
        <div className="container">
          <h1 id="news-title" className={`blaze ${styles.h1}`}>
            {tx.h1}
          </h1>
          <p className={styles.lead}>{tx.lead}</p>
        </div>
      </section>

      {featured ? (
        <section id="latest" className={styles.featuredWrap} aria-labelledby="latest-title">
          <div className={`container ${styles.featured}${featured.image ? '' : ` ${styles.noMedia}`}`}>
            {featured.image ? (
              <div className={styles.featuredMedia}>
                <Image src={featured.image.url} alt={featured.image.alt} fill sizes="(max-width: 720px) 100vw, 620px" />
              </div>
            ) : null}
            <div className={styles.featuredBody}>
              <p className={styles.kicker}>
                {tx.latest}, <time dateTime={featured.date}>{formatDate(featured.date, lang)}</time>
              </p>
              <h2 id="latest-title" className={styles.featuredTitle}>
                {featured.title}
              </h2>
              {featured.highlights.length ? (
                <dl className={styles.highlights}>
                  {featured.highlights.map((h) => (
                    <div key={h.label}>
                      <dt>{h.label}</dt>
                      <dd>{h.text}</dd>
                    </div>
                  ))}
                </dl>
              ) : featured.excerpt ? (
                <p className={styles.featuredExcerpt}>{featured.excerpt}</p>
              ) : null}
              <Link className="btn btn-gold" href={encodePath(featured.path)}>
                {tx.featuredCta}
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <section id="updates" className={styles.updates} aria-labelledby="updates-title">
        <div className={styles.narrow}>
          <h2 id="updates-title" className="visually-hidden">
            {tx.updatesHeading}
          </h2>
          <NewsList chips={filterChips(NEWS_CATEGORIES, lang)} items={items} filterLabel={tx.filter} readLabel={t('readUpdate', lang)} />
        </div>
      </section>

      <section id="follow" className={styles.follow} aria-labelledby="follow-title">
        <div className={`container ${styles.followInner}`}>
          <div>
            <h2 id="follow-title" className={styles.followTitle}>
              {tx.followH2}
            </h2>
            <p className={styles.followText}>{tx.followP}</p>
          </div>
          <div className={styles.followLinks}>
            <a className={`btn ${styles.social}`} href={LINKS.instagram}>
              Instagram
            </a>
            <a className={`btn ${styles.social}`} href={LINKS.facebook}>
              Facebook
            </a>
            <DonateLinks lang={lang} />
          </div>
        </div>
      </section>
    </>
  )
}
