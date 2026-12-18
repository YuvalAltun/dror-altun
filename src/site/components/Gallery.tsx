'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

import type { Lang } from '../../fields/shared'
import { filterChips, GALLERY_CATEGORIES } from '../categories'
import type { Photo } from '../data'
import { CloseIcon } from './Icons'
import styles from './Gallery.module.css'

const T = {
  he: {
    title: 'גלריה',
    count: (n: number) => `${n} תמונות, לחצו על תמונה להגדלה`,
    filter: 'סינון תמונות',
    viewer: 'תצוגת תמונה',
    close: 'סגירה',
    prev: 'התמונה הקודמת',
    next: 'התמונה הבאה',
  },
  en: {
    title: 'Gallery',
    count: (n: number) => `${n} photos, click a photo to enlarge`,
    filter: 'Filter photos',
    viewer: 'Photo viewer',
    close: 'Close',
    prev: 'Previous photo',
    next: 'Next photo',
  },
}

/** Chevron pointing to the inline start (flipped for right-to-left in CSS). */
const Chevron = () => (
  <svg
    className={styles.chev}
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    aria-hidden
    focusable={false}
  >
    <path d="M15 6l-6 6 6 6" />
  </svg>
)

/** Photo gallery: category filter chips, masonry thumbnails and a lightbox. */
export function Gallery({ lang, photos }: { lang: Lang; photos: Photo[] }) {
  const L = T[lang]
  const chips = filterChips(GALLERY_CATEGORIES, lang)
  const [cat, setCat] = useState('all')
  const [cur, setCur] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const thumbs = useRef(new Map<number, HTMLButtonElement>())
  const lastId = useRef<number | null>(null)

  const visible = cat === 'all' ? photos : photos.filter((p) => p.category === cat)
  const n = visible.length
  const photo = cur === null ? null : visible[cur]

  const show = useCallback((i: number) => setCur(((i % n) + n) % n), [n])
  const close = useCallback(() => setCur(null), [])

  // Open/close the modal dialog and move focus: into the viewer on open, back to the photo on close.
  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (photo) {
      lastId.current = photo.id
      if (!d.open) {
        d.showModal()
      }
      closeBtn.current?.focus()
    } else if (d.open) {
      d.close()
    }
  }, [photo])

  const onClosed = () => {
    setCur(null)
    const id = lastId.current
    if (id !== null) thumbs.current.get(id)?.focus()
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (cur === null) return
    const rtl = lang === 'he'
    if (e.key === 'ArrowLeft') show(rtl ? cur + 1 : cur - 1)
    else if (e.key === 'ArrowRight') show(rtl ? cur - 1 : cur + 1)
    else return
    e.preventDefault()
  }

  return (
    <>
      <div className={styles.head}>
        <div>
          <h2 className={styles.title}>{L.title}</h2>
          <p className={styles.count}>{L.count(photos.length)}</p>
        </div>
        <div role="group" aria-label={L.filter} className={styles.chips}>
          {chips.map((c) => (
            <button
              key={c.value}
              type="button"
              className={styles.chip}
              aria-pressed={cat === c.value}
              onClick={() => setCat(c.value)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <ul className={styles.grid}>
        {visible.map((p, i) => (
          <li key={p.id} className={styles.item}>
            <button
              type="button"
              className={`${styles.thumb} zoom`}
              aria-label={p.caption || undefined}
              onClick={() => show(i)}
              ref={(el) => {
                if (el) thumbs.current.set(p.id, el)
                else thumbs.current.delete(p.id)
              }}
            >
              <Image
                src={p.image.url}
                alt={p.image.alt || p.caption}
                width={p.image.width ?? 1200}
                height={p.image.height ?? 900}
                sizes="(max-width: 520px) 92vw, (max-width: 820px) 46vw, 300px"
              />
              {p.caption ? (
                <span className={styles.cap} aria-hidden>
                  {p.caption}
                </span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className={styles.lightbox}
        aria-label={L.viewer}
        onClose={onClosed}
        onKeyDown={onKeyDown}
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
      >
        <button
          ref={closeBtn}
          type="button"
          className={styles.close}
          aria-label={L.close}
          onClick={close}
        >
          <CloseIcon size={22} />
        </button>
        {photo ? (
          <Image
            key={photo.id}
            className={styles.full}
            src={photo.image.url}
            alt={photo.image.alt || photo.caption}
            width={photo.image.width ?? 1600}
            height={photo.image.height ?? 1200}
            sizes="(max-width: 1196px) 92vw, 1100px"
          />
        ) : null}
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.nav}
            aria-label={L.prev}
            onClick={() => cur !== null && show(cur - 1)}
          >
            <Chevron />
          </button>
          <span className={styles.caption} aria-live="polite">
            {photo ? `${photo.caption} (${(cur ?? 0) + 1} / ${n})` : ''}
          </span>
          <button
            type="button"
            className={`${styles.nav} ${styles.next}`}
            aria-label={L.next}
            onClick={() => cur !== null && show(cur + 1)}
          >
            <Chevron />
          </button>
        </div>
      </dialog>
    </>
  )
}
