import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import Image from 'next/image'
import Link from 'next/link'

import type { Lang } from '../../fields/shared'
import type { Img } from '../data'
import { formatDate, t } from '../i18n'
import { absoluteUrl, encodePath } from '../urls'
import styles from './Article.module.css'
import { FacebookIcon, MailIcon, WhatsAppIcon } from './Icons'
import { RichText } from './RichText'

export type MoreItem = { href: string; title: string; meta: string; text: string }

/** Single news item / story page. */
export function Article({
  lang,
  kind,
  title,
  date,
  image,
  byline,
  content,
  contentLang,
  back,
  path,
  quote,
  more,
  children,
}: {
  lang: Lang
  kind: 'news' | 'story'
  title: string
  date: string
  image?: Img | null
  byline?: string
  content: unknown
  contentLang: Lang
  back: { href: string; label: string }
  /** Path of this page (for the share links). */
  path: string
  /** Highlighted quote (stories). */
  quote?: string
  more?: { heading: string; items: MoreItem[]; all: { href: string; label: string } }
  children?: React.ReactNode
}) {
  const url = absoluteUrl(path)
  const shareLabel = lang === 'he' ? 'שיתוף' : 'Share'
  const share = [
    { label: 'WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`, icon: <WhatsAppIcon size={20} /> },
    { label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, icon: <FacebookIcon size={20} /> },
    { label: lang === 'he' ? 'אימייל' : 'Email', href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`, icon: <MailIcon size={20} /> },
  ]
  return (
    <article className={styles.article}>
      <div className={styles.narrow}>
        <Link className={styles.back} href={encodePath(back.href)}>
          <span aria-hidden>{lang === 'he' ? '→' : '←'}</span> {back.label}
        </Link>
        <p className={styles.meta}>
          <time dateTime={date}>{formatDate(date, lang)}</time>
          {byline ? <span> · {byline}</span> : null}
        </p>
        <h1 className={styles.title}>{title}</h1>
        {quote ? (
          <p className={styles.quote} lang={contentLang === lang ? undefined : lang}>
            {quote}
          </p>
        ) : null}
      </div>
      {image && image.width && image.height ? (
        <div className={styles.hero}>
          <Image src={image.url} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 1000px) 100vw, 960px" priority />
        </div>
      ) : null}
      <div className={styles.narrow}>
        {contentLang !== lang && <p className={styles.note}>{t('hebrewOnly', lang)}</p>}
        <div lang={contentLang === lang ? undefined : contentLang} dir={contentLang === lang ? undefined : contentLang === 'he' ? 'rtl' : 'ltr'}>
          <RichText data={content as SerializedEditorState} className={`prose${kind === 'story' ? ' story' : ''}`} />
        </div>
        <div className={styles.share}>
          <span>{shareLabel}</span>
          {share.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={`${shareLabel}: ${s.label}`}>
              {s.icon}
            </a>
          ))}
        </div>
      </div>
      {children}
      {more && more.items.length ? (
        <nav className={styles.more} aria-labelledby="more-title">
          <div className={styles.moreHead}>
            <h2 id="more-title">{more.heading}</h2>
            <Link href={encodePath(more.all.href)}>{more.all.label}</Link>
          </div>
          <ul>
            {more.items.map((m) => (
              <li key={m.href}>
                <Link href={encodePath(m.href)}>
                  <span className={styles.moreMeta}>{m.meta}</span>
                  <b>{m.title}</b>
                  {m.text ? <span className={styles.moreText}>{m.text}</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </article>
  )
}
