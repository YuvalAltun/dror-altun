import Image from 'next/image'
import Link from 'next/link'

import type { Lang } from '../../fields/shared'
import { LINKS, LOGO, NAV, href, t } from '../i18n'
import { encodePath } from '../urls'
import styles from './Header.module.css'
import { MobileMenu } from './MobileMenu'

export function DonateLinks({ lang, size }: { lang: Lang; size?: 'sm' }) {
  const cls = size === 'sm' ? ' btn-sm' : ''
  return (
    <>
      <a className={`btn btn-gold${cls}`} href={LINKS.donateQuick} target="_blank" rel="noopener">
        {t('donateQuick', lang)}
      </a>
      <a className={`btn btn-dark${cls}`} href={LINKS.donateTax[lang]}>
        {t('donateTax', lang)}
      </a>
    </>
  )
}

const DONATE = {
  he: {
    open: 'לתרומה',
    title: 'תרומה להקמת ״מעלות דרור״',
    quickSub: 'bit · Apple Pay · Google Pay · אשראי',
    taxSub: 'אשראי · bit · PayPal · קבלה מוכרת לצורכי מס',
    why: 'לאן הולכת התרומה',
  },
  en: {
    open: 'Donate',
    title: 'Give to build Ma’alot Dror',
    quickSub: 'bit · Apple Pay · Google Pay · card',
    taxSub: 'Card · bit · PayPal · tax-recognized receipt',
    why: 'Where your gift goes',
  },
} as const

/** One "Donate" button; the panel it opens offers both ways to give. */
function DonateMenu({ lang }: { lang: Lang }) {
  const tx = DONATE[lang]
  return (
    <>
      <button type="button" className={`btn btn-gold btn-sm ${styles.donateBtn}`} popoverTarget="donate-menu">
        {tx.open}
      </button>
      <div id="donate-menu" popover="auto" className={styles.donatePanel}>
        <p className={styles.donateTitle}>{tx.title}</p>
        <a className={styles.option} href={LINKS.donateQuick} target="_blank" rel="noopener">
          <b>{t('donateQuick', lang)}</b>
          <span>{tx.quickSub}</span>
        </a>
        <a className={styles.option} href={LINKS.donateTax[lang]}>
          <b>{t('donateTax', lang)}</b>
          <span>{tx.taxSub}</span>
        </a>
        <Link className={styles.why} href={encodePath(href('donate', lang))}>
          {tx.why}
        </Link>
      </div>
    </>
  )
}

/** Site header. `altHref` is the address of this page in the other language. */
export function Header({ lang, current, altHref }: { lang: Lang; current?: string; altHref: string }) {
  const other: Lang = lang === 'he' ? 'en' : 'he'
  const nav = NAV.map((n) => ({
    href: href(n.key, lang) + (n.hash ? `#${n.hash}` : ''),
    label: n.label[lang],
    current: !n.hash && current === href(n.key, lang),
  }))
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href={encodePath(href('home', lang))} className={styles.logo}>
          <Image src={LOGO} alt={t('logoAlt', lang)} width={174} height={58} priority />
        </Link>
        <nav className={styles.nav} aria-label={t('mainNav', lang)}>
          {nav.map((n) => (
            <Link key={n.href} href={encodePath(n.href)} aria-current={n.current ? 'page' : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className={styles.actions}>
          <Link className={`${styles.lang} hide-sm`} href={encodePath(altHref)} lang={other} hrefLang={other}>
            {t('otherLang', lang)}
          </Link>
          <DonateMenu lang={lang} />
          <MobileMenu lang={lang} nav={nav} altHref={altHref} />
        </div>
      </div>
    </header>
  )
}
