import type React from 'react'

import type { Lang } from '../../fields/shared'
import type { Fundraising } from '../data'
import styles from './FundraisingBars.module.css'

const STEPS = 20

/**
 * The "staircase" fundraising meter: 20 rising steps, one per 5% of the goal.
 * Steps climb in the reading direction (right-to-left in Hebrew).
 */
export function FundraisingBars({ data, lang }: { data: Fundraising; lang: Lang }) {
  const filled = Math.max(0, Math.min(STEPS, Math.floor(data.percent / (100 / STEPS))))
  const label =
    lang === 'he'
      ? `התקדמות הגיוס: ${data.percent}% מהיעד, ${filled} מתוך ${STEPS} מדרגות`
      : `Fundraising progress: ${data.percent}% of the goal, ${filled} of ${STEPS} steps`
  const bars = Array.from({ length: STEPS }, (_, i) => {
    const h = 7 * (i + 1)
    const x = i * 21
    const style = { '--i': i } as React.CSSProperties
    return i < filled ? (
      <rect key={i} style={style} x={x} y={170 - h} width={19} height={h} rx={1} fill="#f0b43c" />
    ) : (
      <rect
        key={i}
        style={style}
        x={x + 0.75}
        y={170 - h + 0.75}
        width={17.5}
        height={h - 1.5}
        rx={1}
        fill="none"
        stroke="rgba(238,241,234,0.35)"
        strokeWidth={1.5}
      />
    )
  })
  const last = filled - 1
  return (
    <svg viewBox="0 0 420 170" role="img" aria-label={label} className={styles.meter}>
      <g className={lang === 'he' ? styles.flip : undefined}>
        {bars}
        {last >= 0 && <circle cx={last * 21 + 9.5} cy={170 - 7 * (last + 1) - 9} r={6} fill="#eef1ea" />}
      </g>
    </svg>
  )
}
