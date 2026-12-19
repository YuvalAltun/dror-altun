import Link from 'next/link'

import type { Lang } from '../../fields/shared'
import { getFundraising } from '../data'
import { LINKS, formatShekels, href, t } from '../i18n'
import { encodePath } from '../urls'
import styles from './SupportBand.module.css'

const T = {
  he: {
    kicker: 'מעלות דרור',
    title: 'מקימים לזכרו של דרור אתר הנצחה וחינוך מול נוף הגליל שאהב',
    text: 'כל שקל הופך לאבן, לעץ ולספסל במקום שבו ילדים, חיילים ומטיילים יפגשו את דרור.',
    about: 'על האתר המתוכנן',
    of: 'מתוך',
  },
  en: {
    kicker: 'Ma’alot Dror',
    title: 'In Dror’s memory we are building a memorial and education site facing the Galilee landscape he loved',
    text: 'Every shekel becomes a stone, a tree and a bench in a place where children, soldiers and hikers will meet Dror.',
    about: 'About the planned site',
    of: 'of',
  },
} as const

/** Call to support Ma'alot Dror, with live fundraising progress. Closes news items and stories. */
export async function SupportBand({ lang }: { lang: Lang }) {
  const tx = T[lang]
  const fund = await getFundraising()
  return (
    <aside className={styles.band} aria-labelledby="support-title">
      <div className={`topo ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.kicker}>{tx.kicker}</p>
          <h2 id="support-title" className={styles.title}>
            {tx.title}
          </h2>
          <p className={styles.text}>{tx.text}</p>
          <Link className={styles.about} href={encodePath(href('memorialSite', lang))}>
            {tx.about}
          </Link>
        </div>
        <div className={styles.side}>
          <p className={styles.figures}>
            <b>{formatShekels(fund.raised, lang)}</b>{' '}
            <span>
              {tx.of} {formatShekels(fund.goal, lang)} · {fund.percent}%
            </span>
          </p>
          <div
            className={styles.meter}
            role="img"
            aria-label={`${t('raised', lang)}: ${formatShekels(fund.raised, lang)} ${tx.of} ${formatShekels(fund.goal, lang)}`}
          >
            <span style={{ inlineSize: `${Math.min(100, fund.percent)}%` }} />
          </div>
          <div className={styles.actions}>
            <a className="btn btn-gold btn-lg" href={LINKS.donateQuick} target="_blank" rel="noopener">
              {t('donateQuick', lang)}
            </a>
            <a className="btn btn-ghost-light btn-gold-border" href={LINKS.donateTax[lang]}>
              {t('donateTax', lang)}
            </a>
          </div>
        </div>
      </div>
    </aside>
  )
}
