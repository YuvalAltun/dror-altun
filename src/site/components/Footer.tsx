import Image from 'next/image'
import Link from 'next/link'

import type { Lang } from '../../fields/shared'
import { LINKS, LOGO, NAV, href, t } from '../i18n'
import { encodePath } from '../urls'
import styles from './Footer.module.css'
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './Icons'

const IZKOR_EN = 'https://www.izkor.gov.il/en/fallen/Dror%20Altun/en_601b722d0c433b3020960045aca0c28e'

export function Footer({ lang, altHref }: { lang: Lang; altHref: string }) {
  const other: Lang = lang === 'he' ? 'en' : 'he'
  return (
    <>
      <footer className={`topo ${styles.footer}`}>
        <div className={styles.inner}>
          <div className={styles.brand}>
            <Link href={encodePath(href('home', lang))} className={styles.logo} aria-label={t('siteName', lang)}>
              <Image src={LOGO} alt="" width={96} height={96} />
            </Link>
            <p className={styles.memory}>{lang === 'he' ? 'לזכרו של רס״מ דרור אלטון ז״ל' : 'In memory of SFC Dror Altun'}</p>
            <p className={styles.years}>1994–2023</p>
            <div className={styles.socials}>
              <a href={LINKS.instagram} aria-label={t('instagram', lang)}>
                <InstagramIcon />
              </a>
              <a href={LINKS.facebook} aria-label={t('facebook', lang)}>
                <FacebookIcon />
              </a>
              <a href={LINKS.whatsapp} aria-label={t('whatsapp', lang)}>
                <WhatsAppIcon />
              </a>
            </div>
          </div>
          <nav className={styles.links} aria-label={lang === 'he' ? 'קישורים' : 'Links'}>
            {NAV.filter((n) => !n.hash).map((n) => (
              <Link key={n.key} href={encodePath(href(n.key, lang))}>
                {n.label[lang]}
              </Link>
            ))}
            <Link href={encodePath(href('donorPortfolio', lang))}>{lang === 'he' ? 'תיק תורם' : 'Donor portfolio'}</Link>
          </nav>
          <address className={styles.address}>
            <b>{t('orgName', lang)}</b>
            <br />
            {t('address', lang)}
            <br />
            <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
            <span className={styles.more}>
              {lang === 'he' ? 'קראו עוד: ' : 'Read more: '}
              <a href={lang === 'he' ? LINKS.izkor : IZKOR_EN}>{lang === 'he' ? 'יזכור' : 'Yizkor'}</a>
              {', '}
              <a href={LINKS.remember}>Remember</a>
            </span>
          </address>
          <div className={styles.donate}>
            <a className="btn btn-gold" href={LINKS.donateQuick} target="_blank" rel="noopener">
              {t('donateQuick', lang)}
            </a>
            <a className="btn btn-ghost-light btn-gold-border" href={LINKS.donateTax[lang]}>
              {t('donateTax', lang)}
            </a>
          </div>
        </div>
        <div className={styles.bottom}>
          <Link href={encodePath(href('accessibility', lang))}>{lang === 'he' ? 'הצהרת נגישות' : 'Accessibility statement'}</Link>
          <Link href={encodePath(href('privacy', lang))}>{lang === 'he' ? 'מדיניות פרטיות' : 'Privacy policy'}</Link>
          <Link href={encodePath(altHref)} lang={other} hrefLang={other}>
            {t('otherLangFooter', lang)}
          </Link>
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
