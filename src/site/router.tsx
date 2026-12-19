import type { Metadata } from 'next'
import { notFound, permanentRedirect, redirect } from 'next/navigation'
import { cache } from 'react'

import { safeDecode, type Lang } from '../fields/shared'
import { NEWS_CATEGORIES } from './categories'
import { Article, type MoreItem } from './components/Article'
import { SupportBand } from './components/SupportBand'
import { SiteShell } from './components/SiteShell'
import {
  findEnglishStoryPath,
  findRedirect,
  getFundraising,
  getNewsArticle,
  getStory,
  getTranslationPath,
  type NewsArticle,
  type StoryArticle,
} from './data'
import { PAGES, formatDate, href, t, type PageKey } from './i18n'
import { PAGE_MODULES } from './pages'
import { getFaq } from './faq'
import { JsonLd, articleLd, breadcrumbLd, buildMetadata, faqLd, organizationLd, personLd, placeLd, websiteLd } from './seo'
import { encodePath } from './urls'

/*
 * One catch-all route per language renders everything:
 *   fixed pages (src/site/pages)  →  news /YYYY/MM/DD/slug/  →  stories /stories/slug/
 *   →  redirects managed in the admin  →  404
 */

type Route =
  | { kind: 'page'; key: PageKey; path: string }
  | { kind: 'news'; path: string; item: NewsArticle }
  | { kind: 'story'; path: string; item: StoryArticle }
  | { kind: 'redirect'; to: string; permanent: boolean }
  | null

/** Decoded public path with leading and trailing slash. */
export function toPath(lang: Lang, segments: string[] | undefined): string {
  const parts = [...(lang === 'en' ? ['en'] : []), ...(segments ?? []).map(safeDecode)]
  return parts.length ? `/${parts.join('/')}/` : '/'
}

const pageByPath = new Map<string, PageKey>(
  (Object.keys(PAGES) as PageKey[]).flatMap((k) => [
    [PAGES[k].he, k],
    [PAGES[k].en, k],
  ]),
)

export const resolveRoute = cache(async (lang: Lang, segments: string[] | undefined): Promise<Route> => {
  const path = toPath(lang, segments)
  const key = pageByPath.get(path)
  if (key && PAGES[key][lang] === path) return { kind: 'page', key, path }

  const rest = (segments ?? []).map(safeDecode)
  if (rest.length === 4 && /^\d{4}$/.test(rest[0]) && /^\d{2}$/.test(rest[1]) && /^\d{2}$/.test(rest[2])) {
    const item = await getNewsArticle(lang, rest[3], [rest[0], rest[1], rest[2]])
    if (item) return { kind: 'news', path: item.path, item }
  }

  if (rest.length === 2 && rest[0] === 'stories') {
    const item = await getStory(lang, rest[1])
    if (item) return { kind: 'story', path: item.path, item }
    // English stories used to live at /stories/<english-slug>/ (without /en).
    if (lang === 'he') {
      const en = await findEnglishStoryPath(rest[1])
      if (en) return { kind: 'redirect', to: en, permanent: true }
    }
  }

  if (path === '/en/') return { kind: 'redirect', to: PAGES.home.en, permanent: true }

  const r = await findRedirect(path)
  if (r) return { kind: 'redirect', to: r.to, permanent: r.permanent }
  return null
})

async function altPathOf(route: NonNullable<Route>, lang: Lang): Promise<string | null> {
  const other: Lang = lang === 'he' ? 'en' : 'he'
  if (route.kind === 'page') return PAGES[route.key][other]
  if (route.kind === 'news') return getTranslationPath('posts', route.item.id, other)
  if (route.kind === 'story') return getTranslationPath('stories', route.item.id, other)
  return null
}

export async function routeMetadata(lang: Lang, segments: string[] | undefined): Promise<Metadata> {
  const route = await resolveRoute(lang, segments)
  if (!route || route.kind === 'redirect') return {}
  const altPath = await altPathOf(route, lang)
  if (route.kind === 'page') {
    const meta = PAGE_MODULES[route.key].meta[lang]
    return buildMetadata({ lang, path: route.path, altPath, ...meta, absoluteTitle: route.key === 'home' })
  }
  const item = route.item
  const description =
    route.kind === 'news'
      ? route.item.excerpt || item.title
      : route.item.quote || route.item.excerpt || item.title
  // Stories: say who is speaking and about whom ("Netanel, fellow platoon commander – about Dror Altun"),
  // and give search snippets the quote plus the opening lines.
  let title = item.title
  let desc = description
  if (route.kind === 'story') {
    const { name, role, quote, excerpt } = route.item
    const who = role && !title.includes(role) ? `${name && !title.includes(name) ? `${title} – ${name}` : title}, ${role}` : title
    title = /דרור|Dror/.test(who) ? who : `${who} – ${lang === 'he' ? 'על דרור אלטון ז״ל' : 'about Dror Altun'}`
    if (quote && excerpt) desc = `“${quote}” ${excerpt}`.slice(0, 300)
  }
  return buildMetadata({
    lang,
    path: route.path,
    altPath,
    title,
    description: desc,
    image: route.kind === 'news' ? route.item.image : null,
    type: 'article',
    publishedTime: item.date,
    modifiedTime: item.updatedAt,
  })
}

export async function SiteRoute({ lang, segments }: { lang: Lang; segments: string[] | undefined }) {
  const route = await resolveRoute(lang, segments)
  if (!route) notFound()
  if (route.kind === 'redirect') {
    const to = encodePath(safeDecode(route.to))
    if (route.permanent) permanentRedirect(to)
    redirect(to)
  }
  const other: Lang = lang === 'he' ? 'en' : 'he'
  const altHref = (await altPathOf(route, lang)) ?? href('home', other)
  const base = [organizationLd(lang), websiteLd(lang)]

  if (route.kind === 'page') {
    const Page = PAGE_MODULES[route.key].default
    const meta = PAGE_MODULES[route.key].meta[lang]
    const ld =
      route.key === 'home'
        ? [...base, personLd(lang)]
        : [
            ...base,
            breadcrumbLd([
              { name: t('home', lang), path: href('home', lang) },
              { name: meta.title, path: route.path },
            ]),
            ...(route.key === 'ourDror' ? [personLd(lang)] : []),
            ...(route.key === 'memorialSite' ? [placeLd(lang)] : []),
            ...(route.key === 'memorialSite' || route.key === 'donate' ? [faqLd(getFaq(lang, await getFundraising()))] : []),
          ]
    if (PAGE_MODULES[route.key].bare) {
      return (
        <>
          <JsonLd items={ld} />
          <main id="main">
            <Page lang={lang} />
          </main>
        </>
      )
    }
    return (
      <SiteShell lang={lang} current={route.path} altHref={altHref}>
        <JsonLd items={ld} />
        <Page lang={lang} />
      </SiteShell>
    )
  }

  const isNews = route.kind === 'news'
  const listKey: PageKey = isNews ? 'news' : 'stories'
  const listTitle = PAGE_MODULES[listKey].meta[lang].title
  const item = route.item
  const byline = !isNews ? [route.item.name, route.item.role].filter(Boolean).join(', ') : undefined
  const { getNews, getStories } = await import('./data')
  const labels = Object.fromEntries(NEWS_CATEGORIES.map((c) => [c.value, c[lang]]))
  let moreItems: MoreItem[]
  if (isNews) {
    moreItems = (await getNews(lang))
      .filter((n) => n.id !== item.id)
      .slice(0, 3)
      .map((n) => ({ href: n.path, title: n.title, meta: `${formatDate(n.date, lang)} · ${labels[n.category] ?? ''}`, text: n.excerpt }))
  } else {
    // Same circle first (family / unit / friends), then the others
    const others = (await getStories(lang)).filter((s) => s.id !== item.id)
    const same = others.filter((s) => s.category && s.category === route.item.category)
    moreItems = [...same, ...others.filter((s) => !same.includes(s))]
      .slice(0, 3)
      .map((s) => ({ href: s.path, title: s.name || s.title, meta: s.role, text: s.quote || s.excerpt }))
  }
  return (
    <SiteShell lang={lang} current={href(listKey, lang)} altHref={altHref}>
      <JsonLd
        items={[
          ...base,
          articleLd({
            type: isNews ? 'NewsArticle' : 'Article',
            lang,
            path: route.path,
            title: item.title,
            description: isNews ? route.item.excerpt : route.item.quote,
            datePublished: item.date,
            dateModified: item.updatedAt,
            image: isNews ? route.item.image?.url : null,
            author: !isNews ? route.item.name || null : null,
          }),
          breadcrumbLd([
            { name: t('home', lang), path: href('home', lang) },
            { name: listTitle, path: href(listKey, lang) },
            { name: item.title, path: route.path },
          ]),
        ]}
      />
      <Article
        lang={lang}
        kind={isNews ? 'news' : 'story'}
        title={item.title}
        date={item.date}
        image={isNews ? route.item.image : null}
        byline={byline}
        content={item.content}
        contentLang={route.item.contentLang}
        back={{ href: href(listKey, lang), label: t(isNews ? 'backToNews' : 'backToStories', lang) }}
        path={route.path}
        quote={!isNews ? route.item.quote : undefined}
        more={{
          heading: lang === 'he' ? (isNews ? 'עדכונים נוספים' : 'סיפורים נוספים') : isNews ? 'More updates' : 'More stories',
          items: moreItems,
          all: { href: href(listKey, lang), label: lang === 'he' ? (isNews ? 'לכל העדכונים' : 'לכל הסיפורים') : isNews ? 'All updates' : 'All stories' },
        }}
      >
        <SupportBand lang={lang} />
      </Article>
    </SiteShell>
  )
}

/** Every public path of a language as route segments, for static generation at build time. */
export async function staticSegments(lang: Lang): Promise<{ path: string[] }[]> {
  const { getNews, getStories } = await import('./data')
  const strip = (p: string) => p.split('/').filter(Boolean).slice(lang === 'en' ? 1 : 0)
  const pages = (Object.keys(PAGES) as PageKey[]).map((k) => PAGES[k][lang])
  const [news, stories] = await Promise.all([getNews(lang), getStories(lang)])
  return [...pages, ...news.map((n) => n.path), ...stories.map((s) => s.path)].map((p) => ({ path: strip(p) }))
}
