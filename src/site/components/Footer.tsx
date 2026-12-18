import Link from 'next/link'

import type { Lang } from '../../fields/shared'
import { LINKS, href, t } from '../i18n'
import { encodePath } from '../urls'
import styles from './Footer.module.css'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './Icons'

export function Footer({ lang, altHref }: { lang: Lang; altHref: string }) {
  const other: Lang = lang === 'he' ? 'en' : 'he'
  return (
    <>
      <footer className={styles.footer}>
        <div className={styles.inner}>
          <address className={styles.address}>
            <b>{t('orgName', lang)}</b>
            <br />
            {t('address', lang)}
          </address>
          <nav className={styles.links} aria-label={lang === 'he' ? 'קישורים' : 'Links'}>
            <Link href={encodePath(href('foundation', lang))}>{lang === 'he' ? 'העמותה' : 'The Foundation'}</Link>
            <Link href={encodePath(href('accessibility', lang))}>{lang === 'he' ? 'הצהרת נגישות' : 'Accessibility statement'}</Link>
            <Link href={encodePath(href('privacy', lang))}>{lang === 'he' ? 'מדיניות פרטיות' : 'Privacy policy'}</Link>
            <Link href={encodePath(altHref)} lang={other} hrefLang={other}>
              {t('otherLangFooter', lang)}
            </Link>
          </nav>
          <div className={styles.donate}>
            <a className="btn btn-gold" href={LINKS.donateQuick} target="_blank" rel="noopener">
              {t('donateQuick', lang)}
            </a>
            <a className="btn btn-ghost-light btn-gold-border" href={LINKS.donateTax[lang]}>
              {t('donateTax', lang)}
            </a>
          </div>
        </div>
      </footer>

      {/* Bottom bar on small screens */}
      <div className={styles.mbar}>
        <a className="btn btn-gold" href={LINKS.donateQuick} target="_blank" rel="noopener">
          {t('donateQuick', lang)}
        </a>
        <a className="btn btn-dark" href={LINKS.donateTax[lang]}>
          {t('donateTax', lang)}
        </a>
        <a className={styles.round} href={LINKS.whatsapp} aria-label={t('whatsapp', lang)}>
          <WhatsAppIcon />
        </a>
        <a className={`${styles.round} ${styles.social}`} href={LINKS.instagram} aria-label={t('instagram', lang)}>
          <InstagramIcon />
        </a>
        <a className={`${styles.round} ${styles.social}`} href={LINKS.facebook} aria-label={t('facebook', lang)}>
          <FacebookIcon />
        </a>
      </div>
    </>
  )
}
