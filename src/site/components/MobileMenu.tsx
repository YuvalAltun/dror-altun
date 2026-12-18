'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'

import type { Lang } from '../../fields/shared'
import { LINKS, href, t } from '../i18n'
import { encodePath } from '../urls'
import { ChevronUpIcon, CloseIcon, FacebookIcon, InstagramIcon, MenuIcon, WhatsAppIcon } from './Icons'
import styles from './MobileMenu.module.css'

type NavItem = { href: string; label: string; current: boolean }
type Section = { id: string; label: string }

/**
 * Full-screen menu for small screens: site pages, the sections of the current page
 * (collected from `main section[id] h2` when opened), social links and donation buttons.
 * Also renders the floating "back to top" button.
 */
export function MobileMenu({ lang, nav, altHref }: { lang: Lang; nav: NavItem[]; altHref: string }) {
  const [open, setOpen] = useState(false)
  const [sections, setSections] = useState<Section[]>([])
  const [showTop, setShowTop] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  const close = useCallback(() => {
    setOpen(false)
    button.current?.focus()
  }, [])

  /** Open the menu, listing the sections of the current page. */
  const openMenu = () => {
    setSections(
      Array.from(document.querySelectorAll<HTMLElement>('main section[id]')).flatMap((s) => {
        const h = s.querySelector('h2')
        return h?.textContent ? [{ id: s.id, label: h.textContent.trim() }] : []
      }),
    )
    setOpen(true)
  }

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    panel.current?.querySelector<HTMLElement>('button')?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, close])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 900)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const other: Lang = lang === 'he' ? 'en' : 'he'
  const pages = [{ href: href('home', lang), label: t('home', lang), current: false }, ...nav.filter((n) => !n.href.includes('#'))]

  return (
    <>
      <button
        ref={button}
        type="button"
        className={styles.toggle}
        aria-label={t('menu', lang)}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={openMenu}
      >
        <MenuIcon />
      </button>

      <div
        id="site-menu"
        ref={panel}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label={t('menu', lang)}
        hidden={!open}
      >
        <div className={styles.top}>
          <Link href={encodePath(altHref)} lang={other} hrefLang={other} className={styles.lang} onClick={() => setOpen(false)}>
            {t('otherLang', lang)}
          </Link>
          <button type="button" className={styles.close} aria-label={t('closeMenu', lang)} onClick={close}>
            <CloseIcon />
          </button>
        </div>

        <h2>{t('pages', lang)}</h2>
        <ul className={styles.pages}>
          {pages.map((p) => (
            <li key={p.href}>
              <Link href={encodePath(p.href)} aria-current={p.current ? 'page' : undefined} onClick={() => setOpen(false)}>
                {p.label}
              </Link>
            </li>
          ))}
        </ul>

        {sections.length > 1 && (
          <>
            <h2>{t('onThisPage', lang)}</h2>
            <ul className={styles.sections}>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} onClick={() => setOpen(false)}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}

        <a className={`btn btn-gold ${styles.donate}`} href={LINKS.donateQuick} target="_blank" rel="noopener">
          {t('donateQuick', lang)}
        </a>
        <a className={`btn btn-dark ${styles.donate}`} href={LINKS.donateTax[lang]}>
          {t('donateTax', lang)}
        </a>

        <h2>{t('followUs', lang)}</h2>
        <div className={styles.row}>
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

      <button
        type="button"
        className={styles.toTop}
        data-visible={showTop}
        aria-label={t('backToTop', lang)}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ChevronUpIcon />
      </button>
    </>
  )
}
