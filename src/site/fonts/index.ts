import { Assistant, Frank_Ruhl_Libre } from 'next/font/google'
import localFont from 'next/font/local'

/* Self-hosted by Next.js at build time: no request to Google Fonts from visitors' browsers. */

export const serif = Frank_Ruhl_Libre({
  subsets: ['hebrew', 'latin'],
  weight: ['500', '700', '900'],
  display: 'swap',
  variable: '--font-serif',
})

export const sans = Assistant({
  subsets: ['hebrew', 'latin'],
  weight: ['400', '600', '700', '800'],
  display: 'swap',
  variable: '--font-sans',
})

/** Handwritten accent font (Hebrew), used for short headings. */
export const hand = localFont({
  src: './DrorHand.woff2',
  display: 'swap',
  variable: '--font-hand',
})

export const fontVariables = `${serif.variable} ${sans.variable} ${hand.variable}`
