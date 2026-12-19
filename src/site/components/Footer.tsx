import Link from 'next/link'

import type { Lang } from '../../fields/shared'
import { LINKS, href, t } from '../i18n'
import { encodePath } from '../urls'
import styles from './Footer.module.css'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './Icons'

const IZKOR_EN = 'https://www.izkor.gov.il/en/fallen/Dror%20Altun/en_601b722d0c433b3020960045aca0c28e'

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
            <span className={styles.more}>
              {lang === 'he' ? 'קראו עוד: ' : 'Read more: '}
              <a href={lang === 'he' ? LINKS.izkor : IZKOR_EN}>{lang === 'he' ? 'יזכור' : 'Yizkor'}</a>
              {', '}
              <a href={LINKS.remember}>Remember</a>
            </span>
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
