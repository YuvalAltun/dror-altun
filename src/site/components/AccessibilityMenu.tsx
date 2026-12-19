'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import type { Lang } from '../../fields/shared'
import styles from './AccessibilityMenu.module.css'

/*
 * The site's own accessibility menu (no third-party widget).
 * Settings are stored in localStorage and applied as attributes/classes on <html>;
 * the rules live in styles/a11y.css. A11Y_BOOT applies them before first paint.
 */

type Contrast = 'none' | 'high' | 'invert' | 'gray'
type Settings = {
  text: number // 0–4 steps of enlargement
  contrast: Contrast
  spacing: boolean
  font: boolean
  links: boolean
  still: boolean
  cursor: boolean
  guide: boolean
  alt: boolean
}
const DEFAULTS: Settings = { text: 0, contrast: 'none', spacing: false, font: false, links: false, still: false, cursor: false, guide: false, alt: false }
const KEY = 'a11y'
const TOGGLES = ['spacing', 'font', 'links', 'still', 'cursor', 'guide', 'alt'] as const
const MAX_TEXT = 4

/** Inline script for <head>: applies saved settings before the page is painted. */
export const A11Y_BOOT = `try{var s=JSON.parse(localStorage.getItem('${KEY}')||'{}'),h=document.documentElement;if(s.text)h.dataset.a11yText=s.text;if(s.contrast&&s.contrast!=='none')h.dataset.a11yContrast=s.contrast;${JSON.stringify(TOGGLES)}.forEach(function(k){if(s[k])h.classList.add('a11y-'+k)})}catch(e){}`

function apply(s: Settings) {
  const h = document.documentElement
  if (s.text) h.dataset.a11yText = String(s.text)
  else delete h.dataset.a11yText
  if (s.contrast !== 'none') h.dataset.a11yContrast = s.contrast
  else delete h.dataset.a11yContrast
  for (const k of TOGGLES) h.classList.toggle(`a11y-${k}`, s[k])
  // "Image descriptions": show each image's text alternative as a tooltip
  document.querySelectorAll<HTMLImageElement>('img[alt]').forEach((img) => {
    if (s.alt && img.alt) img.title = img.alt
    else if (img.title === img.alt) img.removeAttribute('title')
  })
}

const T = {
  he: {
    open: 'תפריט נגישות',
    title: 'נגישות',
    close: 'סגירה',
    text: 'גודל טקסט',
    smaller: 'הקטנת טקסט',
    bigger: 'הגדלת טקסט',
    contrast: 'ניגודיות וצבע',
    contrasts: { none: 'רגיל', high: 'ניגודיות גבוהה', invert: 'צבעים הפוכים', gray: 'שחור־לבן' },
    spacing: 'ריווח אותיות, מילים ושורות',
    font: 'גופן קריא',
    links: 'הדגשת קישורים',
    still: 'עצירת אנימציות והבהובים',
    cursor: 'סמן עכבר גדול',
    guide: 'מדריך קריאה',
    alt: 'תיאור לתמונות',
    reset: 'איפוס הגדרות',
    statement: 'הצהרת נגישות',
    on: 'פעיל',
  },
  en: {
    open: 'Accessibility menu',
    title: 'Accessibility',
    close: 'Close',
    text: 'Text size',
    smaller: 'Smaller text',
    bigger: 'Larger text',
    contrast: 'Contrast and colour',
    contrasts: { none: 'Default', high: 'High contrast', invert: 'Inverted colours', gray: 'Black & white' },
    spacing: 'Letter, word and line spacing',
    font: 'Readable font',
    links: 'Highlight links',
    still: 'Stop animations and flashing',
    cursor: 'Large mouse pointer',
    guide: 'Reading guide',
    alt: 'Image descriptions',
    reset: 'Reset settings',
    statement: 'Accessibility statement',
    on: 'On',
  },
} as const

const Person = () => (
  <svg width={26} height={26} viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable={false}>
    <circle cx="12" cy="4.2" r="2.2" />
    <path d="M20.2 7.3c-2.7.7-5.4 1.1-8.2 1.1S6.5 8 3.8 7.3a1 1 0 0 0-.5 1.9c1.9.5 3.8.9 5.7 1.1v3.6l-2 6.3a1.1 1.1 0 0 0 2.1.7l1.9-5.7h2l1.9 5.7a1.1 1.1 0 0 0 2.1-.7l-2-6.3v-3.6c1.9-.2 3.8-.6 5.7-1.1a1 1 0 0 0-.5-1.9z" />
  </svg>
)

export function AccessibilityMenu({ lang, statementHref }: { lang: Lang; statementHref: string }) {
  const tx = T[lang]
  const [open, setOpen] = useState(false)
  const [s, setS] = useState<Settings>(DEFAULTS)
  const panel = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const guide = useRef<HTMLDivElement>(null)
  const latest = useRef<Settings>(DEFAULTS)

  // Load saved settings once (the boot script has already applied them to <html>)
  useEffect(() => {
    try {
      const saved = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') } as Settings
      latest.current = saved
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from localStorage
      setS(saved)
      apply(saved)
    } catch {}
  }, [])

  const update = (patch: Partial<Settings>) => {
    const next = { ...latest.current, ...patch }
    latest.current = next
    setS(next)
    apply(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {}
  }

  const close = () => {
    setOpen(false)
    trigger.current?.focus()
  }

  // Escape closes; Alt+A toggles the menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        trigger.current?.focus()
      } else if (e.altKey && e.code === 'KeyA') {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (open) panel.current?.querySelector<HTMLElement>('button')?.focus()
  }, [open])

  // Reading guide: a bar that follows the pointer
  useEffect(() => {
    if (!s.guide) return
    const move = (e: PointerEvent) => {
      if (guide.current) guide.current.style.transform = `translateY(${e.clientY + 14}px)`
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [s.guide])

  const active = s.text > 0 || s.contrast !== 'none' || TOGGLES.some((k) => s[k])

  return (
    <div className={styles.root} data-a11y-ui>
      <button
        ref={trigger}
        type="button"
        className={styles.trigger}
        aria-label={tx.open}
        aria-expanded={open}
        aria-controls="a11y-panel"
        title={`${tx.open} (Alt+A)`}
        onClick={() => setOpen((o) => !o)}
      >
        <Person />
        {active ? <span className={styles.dot} aria-hidden /> : null}
      </button>

      {open ? (
        <div ref={panel} id="a11y-panel" className={styles.panel} role="dialog" aria-label={tx.title}>
          <div className={styles.head}>
            <h2>{tx.title}</h2>
            <button type="button" className={styles.close} onClick={close} aria-label={tx.close}>
              ×
            </button>
          </div>

          <div className={styles.group} role="group" aria-label={tx.text}>
            <span className={styles.label}>{tx.text}</span>
            <div className={styles.stepper}>
              <button type="button" onClick={() => update({ text: Math.max(0, s.text - 1) })} disabled={s.text === 0} aria-label={tx.smaller}>
                −
              </button>
              <output aria-live="polite">{100 + s.text * 10}%</output>
              <button type="button" onClick={() => update({ text: Math.min(MAX_TEXT, s.text + 1) })} disabled={s.text === MAX_TEXT} aria-label={tx.bigger}>
                +
              </button>
            </div>
          </div>

          <div className={styles.group} role="group" aria-label={tx.contrast}>
            <span className={styles.label}>{tx.contrast}</span>
            <div className={styles.options}>
              {(Object.keys(tx.contrasts) as Contrast[]).map((c) => (
                <button key={c} type="button" aria-pressed={s.contrast === c} onClick={() => update({ contrast: c })}>
                  {tx.contrasts[c]}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.toggles}>
            {TOGGLES.map((k) => (
              <button key={k} type="button" aria-pressed={s[k]} onClick={() => update({ [k]: !s[k] })}>
                <span>{tx[k]}</span>
                <span className={styles.state} aria-hidden>
                  {s[k] ? tx.on : ''}
                </span>
              </button>
            ))}
          </div>

          <div className={styles.foot}>
            <button type="button" className={styles.reset} onClick={() => update(DEFAULTS)} disabled={!active}>
              {tx.reset}
            </button>
            <Link href={statementHref} onClick={() => setOpen(false)}>
              {tx.statement}
            </Link>
          </div>
        </div>
      ) : null}

      {s.guide ? <div ref={guide} className={styles.guide} aria-hidden /> : null}
    </div>
  )
}
