import type React from 'react'

import type { Lang } from '../../fields/shared'

/** SEO text for one language of a fixed page. */
export type PageMeta = {
  title: string
  description: string
  /** Social-share image (defaults to the home hero). Path under /public or absolute URL. */
  image?: { url: string; width?: number; height?: number; alt?: string }
}

/**
 * A fixed page of the site. Each page module in this folder default-exports its component
 * and exports `meta` with the title/description in both languages.
 */
export type PageModule = {
  meta: Record<Lang, PageMeta>
  /** The page renders its own minimal header/footer instead of the site's (landing pages). */
  bare?: boolean
  default: (props: { lang: Lang }) => React.ReactNode | Promise<React.ReactNode>
}
