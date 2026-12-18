import Image from 'next/image'
import Link from 'next/link'

import type { Lang } from '../../fields/shared'
import { LINKS, LOGO, NAV, href, t } from '../i18n'
import { encodePath } from '../urls'
import styles from './Header.module.css'
import { FacebookIcon, InstagramIcon } from './Icons'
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
          <a className={`${styles.icon} ${styles.social}`} href={LINKS.instagram} aria-label={t('instagram', lang)}>
            <InstagramIcon />
          </a>
          <a className={`${styles.icon} ${styles.social}`} href={LINKS.facebook} aria-label={t('facebook', lang)}>
            <FacebookIcon />
          </a>
          <Link className={`${styles.lang} hide-sm`} href={encodePath(altHref)} lang={other} hrefLang={other}>
            {t('otherLang', lang)}
          </Link>
          <div className={styles.donate}>
            <DonateLinks lang={lang} size="sm" />
          </div>
          <MobileMenu lang={lang} nav={nav} altHref={altHref} />
        </div>
      </div>
    </header>
  )
}
