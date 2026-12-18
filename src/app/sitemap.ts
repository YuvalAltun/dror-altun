import type { MetadataRoute } from 'next'

import type { Lang } from '../fields/shared'
import { getNews, getStories, getTranslationPath } from '../site/data'
import { PAGES, type PageKey } from '../site/i18n'
import { absoluteUrl } from '../site/urls'

export const revalidate = 3600

/** All pages, news and stories in both languages, with hreflang alternates. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = (Object.keys(PAGES) as PageKey[]).flatMap((k) =>
    (['he', 'en'] as Lang[]).map((lang) => ({
      url: absoluteUrl(PAGES[k][lang]),
      changeFrequency: k === 'news' || k === 'home' ? ('weekly' as const) : ('monthly' as const),
      priority: k === 'home' ? 1 : k === 'accessibility' || k === 'privacy' ? 0.2 : 0.8,
      alternates: { languages: { he: absoluteUrl(PAGES[k].he), en: absoluteUrl(PAGES[k].en) } },
    })),
  )

  for (const lang of ['he', 'en'] as Lang[]) {
    const other: Lang = lang === 'he' ? 'en' : 'he'
    const [news, stories] = await Promise.all([getNews(lang), getStories(lang)])
    for (const [collection, items] of [
      ['posts', news],
      ['stories', stories],
    ] as const) {
      for (const it of items) {
        const alt = await getTranslationPath(collection, it.id, other)
        entries.push({
          url: absoluteUrl(it.path),
          lastModified: it.date,
          changeFrequency: 'yearly',
          priority: 0.6,
          alternates: { languages: { [lang]: absoluteUrl(it.path), ...(alt ? { [other]: absoluteUrl(alt) } : {}) } },
        })
      }
    }
  }
  return entries
}
