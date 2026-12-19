import type { Lang } from '../../fields/shared'
import { getFundraising } from '../data'
import { getFaq } from '../faq'
import styles from './Faq.module.css'
import { ChevronDownIcon } from './Icons'

/** "Questions and answers" – native <details> accordions, readable without JavaScript. */
export async function Faq({ lang, dark }: { lang: Lang; dark?: boolean }) {
  const items = getFaq(lang, await getFundraising())
  return (
    <section id="faq" className={`${styles.faq}${dark ? ` topo ${styles.dark}` : ''}`} aria-labelledby="faq-title">
      <div className={styles.inner}>
        <h2 id="faq-title" className={styles.title}>
          {lang === 'he' ? 'שאלות ותשובות' : 'Questions and answers'}
        </h2>
        <div className={styles.list}>
          {items.map((it, i) => (
            <details key={it.q} className={styles.item} open={i === 0}>
              <summary>
                <h3>{it.q}</h3>
                <ChevronDownIcon size={22} />
              </summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
