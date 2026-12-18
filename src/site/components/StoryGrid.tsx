'use client'

import Link from 'next/link'
import { useState } from 'react'

import styles from './StoryGrid.module.css'

export type StoryCard = {
  id: number
  category: string | null
  title: string
  name: string
  role: string
  quote: string
  excerpt: string
  href: string
}

/** Category filter chips + the grid of story cards (quote cards, then simple title cards). */
export function StoryGrid({
  chips,
  items,
  filterLabel,
  readLabel,
}: {
  chips: { value: string; label: string }[]
  items: StoryCard[]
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
      <div className={styles.grid}>
        {items.map((s) => {
          const hidden = cat !== 'all' && s.category !== cat
          const read = (
            <Link className={styles.read} href={s.href} aria-label={`${readLabel}: ${s.title || s.name}`}>
              {readLabel}
            </Link>
          )
          // Byline for simple cards: only the parts that the title does not already say.
          const byline = [s.name, s.role].filter((x) => x && !s.title.includes(x)).join(' · ')
          return s.quote ? (
            <article key={s.id} className={styles.card} hidden={hidden}>
              <blockquote className={styles.quote}>
                <p>{s.quote}</p>
              </blockquote>
              <div className={styles.foot}>
                <div>
                  <b className={styles.name}>{s.name || s.title}</b>
                  {s.role ? <div className={styles.role}>{s.role}</div> : null}
                </div>
                {read}
              </div>
            </article>
          ) : (
            <article key={s.id} className={`${styles.card} ${styles.simple}`} hidden={hidden}>
              <h3 className={styles.title}>{s.title}</h3>
              {byline ? <p className={styles.byline}>{byline}</p> : null}
              {s.excerpt ? <p className={styles.excerpt}>{s.excerpt}</p> : null}
              <div className={styles.simpleFoot}>{read}</div>
            </article>
          )
        })}
      </div>
    </>
  )
}
