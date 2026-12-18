import type { Metadata } from 'next'
import { notFound, permanentRedirect, redirect } from 'next/navigation'

import { safeDecode, type Lang } from '../fields/shared'
import {
  getSiteSettings,
  langOf,
  plainExcerpt,
  resolvePath,
  richTextToHTML,
} from '../lib/content'
import type { Media, Post, Story } from '../payload-types'
import { RunScript } from './RunScript'

export function toPath(prefix: string, segments?: string[]): string {
  const parts = [...(prefix ? [prefix] : []), ...(segments ?? []).map(safeDecode)]
  return parts.length ? `/${parts.join('/')}/` : '/'
}

const SITE = 'https://dror-altun.co.il'

export async function siteMetadata(path: string): Promise<Metadata> {
  const r = await resolvePath(path)
  if (!r || r.kind === 'redirect') return {}
  const doc = r.doc
  const settings = await getSiteSettings()
  const lang = langOf(doc)
  const siteName = (lang === 'en' ? settings.siteNameEn : settings.siteNameHe) || 'בדרכי - דרור אלטון'
  const meta = (doc as { meta?: { title?: string | null; description?: string | null; image?: Media | number | null } }).meta
  const title = meta?.title || `${doc.title} - ${siteName}`
  let description = meta?.description || undefined
  if (!description && r.kind !== 'page') {
    description = (r.doc as Post | Story).excerpt || plainExcerpt(richTextToHTML((r.doc as Post | Story).content), 155)
  }
  const img =
    (meta?.image && typeof meta.image === 'object' ? meta.image : null) ||
    (r.kind !== 'page' && typeof (r.doc as Post).featuredImage === 'object' ? ((r.doc as Post).featuredImage as Media) : null) ||
    (typeof settings.defaultImage === 'object' ? settings.defaultImage : null)
  return {
    metadataBase: new URL(SITE),
    title: { absolute: title },
    description,
    alternates: { canonical: doc.path ?? path },
    openGraph: {
      type: r.kind === 'page' ? 'website' : 'article',
      title,
      description,
      siteName,
      locale: lang === 'en' ? 'en_GB' : 'he_IL',
      url: doc.path ?? path,
      images: img?.url ? [{ url: img.url, width: img.width ?? undefined, height: img.height ?? undefined }] : undefined,
    },
  }
}

export async function SiteRoute({ path, lang }: { path: string; lang: Lang }) {
  const r = await resolvePath(path)
  if (!r) notFound()
  if (r.kind === 'redirect') {
    if (r.permanent) permanentRedirect(encodeURI(safeDecode(r.to)))
    redirect(encodeURI(safeDecode(r.to)))
  }

  if (r.kind === 'page') {
    return (
      <>
        <div dangerouslySetInnerHTML={{ __html: r.doc.html }} />
        <RunScript code={r.doc.js} />
      </>
    )
  }

  // Single news post or story: shared template with the site header/footer from Site settings.
  const doc = r.doc
  const docLang = langOf(doc)
  const settings = await getSiteSettings()
  const header = docLang === 'en' ? settings.headerEn : settings.headerHe
  const footer = docLang === 'en' ? settings.footerEn : settings.footerHe
  const isStory = r.kind === 'story'
  const back = isStory
    ? docLang === 'en'
      ? { href: '/en/family-and-friends-share-stories/', label: 'All stories' }
      : { href: '/משפחה-וחברים-מספרים/', label: 'לכל הסיפורים' }
    : docLang === 'en'
      ? { href: '/en/whats-new/', label: 'All updates' }
      : { href: '/מה-חדש/', label: 'לכל העדכונים' }
  const date = new Date(doc.publishedAt).toLocaleDateString(docLang === 'en' ? 'en-GB' : 'he-IL', {
    timeZone: 'Asia/Jerusalem',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  const hero = !isStory && typeof (doc as Post).featuredImage === 'object' ? ((doc as Post).featuredImage as Media) : null
  const body = richTextToHTML(doc.content)
  const heroInBody = hero?.url ? body.includes(hero.url) : false
  const arrow = docLang === 'en' ? '←' : '→'

  return (
    <div className="single" dir={docLang === 'en' ? 'ltr' : 'rtl'} lang={docLang === 'en' ? 'en' : 'he'}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@500;700;900&family=Assistant:wght@400;600;700;800&display=swap"
        rel="stylesheet"
      />
      {header ? <div dangerouslySetInnerHTML={{ __html: header }} /> : null}
      <main>
        <a className="back" href={back.href}>
          <span aria-hidden="true">{arrow}</span> {back.label}
        </a>
        {!isStory && <time className="date" dateTime={doc.publishedAt}>{date}</time>}
        <h1>{doc.title}</h1>
        {hero?.url && !heroInBody ? (
          <figure className="hero">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={hero.url} alt={hero.alt ?? ''} width={hero.width ?? undefined} height={hero.height ?? undefined} />
          </figure>
        ) : null}
        <div className="body" dangerouslySetInnerHTML={{ __html: body }} />
      </main>
      {footer ? <div dangerouslySetInnerHTML={{ __html: footer }} /> : null}
      <RunScript code={settings.templateJs} />
    </div>
  )
}
