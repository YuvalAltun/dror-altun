'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import styles from './NewsList.module.css'

export type NewsListItem = {
  id: number
  category: string
  categoryLabel: string
  date: string
  dateText: string
  title: string
  excerpt: string
  href: string
  image: { url: string; alt: string } | null
}

/** Category filter chips + the list of updates (all items are rendered on the server; the filter only hides). */
export function NewsList({
  chips,
  items,
  filterLabel,
  readLabel,
}: {
  chips: { value: string; label: string }[]
  items: NewsListItem[]
  filterLabel: string
  readLabel: string
}) {
  const [cat, setCat] = useState('all')
  return (
    <>
      <div className={styles.chips} role="group" aria-label={filterLabel}>
        {chips.map((c) => (
          <button key={c.value} type="button" className={styles.chip} aria-pressed={cat === c.value} onClick={() => setCat(c.value)}>
            {c.label}
          </button>
        ))}
      </div>
      <ol className={styles.list}>
        {items.map((n) => (
          <li key={n.id} className={styles.item} hidden={cat !== 'all' && n.category !== cat}>
            <div>
              <time className={styles.date} dateTime={n.date}>
                {n.dateText}
              </time>
              <div className={styles.cat}>{n.categoryLabel}</div>
            </div>
            <article className={styles.body}>
              <div className={styles.text}>
                <h3 className={styles.title}>
                  <Link href={n.href}>{n.title}</Link>
                </h3>
                {n.excerpt ? <p className={styles.excerpt}>{n.excerpt}</p> : null}
                <Link className={styles.read} href={n.href} aria-label={`${readLabel}: ${n.title}`}>
                  {readLabel}
                </Link>
              </div>
              {n.image ? (
                <div className={styles.thumb}>
                  <Image src={n.image.url} alt={n.image.alt} fill sizes="200px" />
                </div>
              ) : null}
            </article>
          </li>
        ))}
      </ol>
    </>
  )
}
