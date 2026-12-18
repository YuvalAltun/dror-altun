import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import Image from 'next/image'
import Link from 'next/link'

import type { Lang } from '../../fields/shared'
import type { Img } from '../data'
import { formatDate, t } from '../i18n'
import { encodePath } from '../urls'
import styles from './Article.module.css'
import { RichText } from './RichText'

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
}) {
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
      </div>
    </article>
  )
}
