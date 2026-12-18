import type React from 'react'

import type { Lang } from '../../fields/shared'
import { t } from '../i18n'
import { Footer } from './Footer'
import { Header } from './Header'

/** Header + main + footer around every public page. */
export function SiteShell({
  lang,
  current,
  altHref,
  children,
}: {
  lang: Lang
  /** This page's path (to mark the current menu item). */
  current?: string
  /** This page in the other language (falls back to the other language's home page). */
  altHref: string
  children: React.ReactNode
}) {
  return (
    <>
      <a className="skip-link" href="#main">
        {t('skipToContent', lang)}
      </a>
      <Header lang={lang} current={current} altHref={altHref} />
      <main id="main">{children}</main>
      <Footer lang={lang} altHref={altHref} />
    </>
  )
}
