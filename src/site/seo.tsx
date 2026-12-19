import type { Metadata } from 'next'

import type { Lang } from '../fields/shared'
import { LINKS, LOGO, PAGES, t } from './i18n'
import { SITE_URL, absoluteUrl } from './urls'

/*
 * Search & AI-search optimisation:
 * - every page has a canonical URL and hreflang alternates (he / en / x-default)
 * - Open Graph + Twitter cards with an image
 * - JSON-LD structured data (organisation, website, the person, articles, breadcrumbs) so
 *   search engines and AI answer engines can understand who Dror was, what the foundation
 *   is and how to donate.
 */

type ShareImage = { url: string; width?: number; height?: number; alt?: string }

export const DEFAULT_IMAGE: ShareImage = { url: '/images/2025/03/dror_header.png', width: 1625, height: 595 }

type MetaInput = {
  lang: Lang
  path: string
  /** Address of the same page in the other language, if it exists. */
  altPath?: string | null
  title: string
  description: string
  image?: ShareImage | null
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  /** Use the title as-is (home page) instead of appending the site name. */
  absoluteTitle?: boolean
}

export function buildMetadata(m: MetaInput): Metadata {
  const siteName = t('siteName', m.lang)
  const title = m.absoluteTitle ? m.title : `${m.title} | ${siteName}`
  const languages: Record<string, string> = { [m.lang]: absoluteUrl(m.path) }
  if (m.altPath) languages[m.lang === 'he' ? 'en' : 'he'] = absoluteUrl(m.altPath)
  languages['x-default'] = languages.he ?? absoluteUrl(m.path)
  const image = m.image ?? DEFAULT_IMAGE
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: title },
    description: m.description,
    alternates: { canonical: absoluteUrl(m.path), languages },
    openGraph: {
      type: m.type ?? 'website',
      siteName,
      title,
      description: m.description,
      url: absoluteUrl(m.path),
      locale: m.lang === 'he' ? 'he_IL' : 'en_US',
      alternateLocale: m.altPath ? [m.lang === 'he' ? 'en_US' : 'he_IL'] : undefined,
      images: [{ url: image.url, width: image.width, height: image.height, alt: image.alt ?? title }],
      ...(m.type === 'article' ? { publishedTime: m.publishedTime, modifiedTime: m.modifiedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title, description: m.description, images: [image.url] },
  }
}

/* ---------------- JSON-LD ---------------- */

const ORG_ID = `${SITE_URL}/#organization`
const SITE_ID = `${SITE_URL}/#website`
const PERSON_ID = `${SITE_URL}/#dror-altun`

export function organizationLd(lang: Lang) {
  return {
    '@type': 'NGO',
    '@id': ORG_ID,
    name: t('orgName', lang),
    alternateName: [t('orgName', lang === 'he' ? 'en' : 'he'), 'BeDarki', 'בדרכי'],
    url: SITE_URL,
    logo: absoluteUrl(LOGO),
    email: LINKS.email,
    telephone: '+972-58-4987243',
    address: {
      '@type': 'PostalAddress',
      streetAddress: lang === 'he' ? 'רחוב התמר 3, ת.ד. 10' : '3 Hatamar St., P.O. Box 10',
      addressLocality: lang === 'he' ? 'צורית' : 'Tzurit',
      postalCode: '2010400',
      addressCountry: 'IL',
    },
    sameAs: [LINKS.instagram, LINKS.facebook],
    description:
      lang === 'he'
        ? 'עמותת ההנצחה של רס״מ דרור אלטון ז״ל, לוחם הימ״מ שנפל ב־7 באוקטובר 2023. העמותה מקימה את ״מעלות דרור״ – אתר הנצחה וחינוך בצורית שבגליל.'
        : 'The memorial foundation for SFC Dror Altun, a Yamam fighter who fell on October 7, 2023. The foundation is building Ma’alot Dror, a memorial and education site in Tzurit, in the Galilee.',
    potentialAction: {
      '@type': 'DonateAction',
      target: [LINKS.donateTax[lang], LINKS.donateQuick],
      recipient: { '@id': ORG_ID },
    },
  }
}

export function personLd(lang: Lang) {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: lang === 'he' ? 'דרור אלטון' : 'Dror Altun',
    alternateName: lang === 'he' ? 'Dror Altun' : 'דרור אלטון',
    honorificPrefix: lang === 'he' ? 'רס״מ' : 'SFC',
    birthDate: '1994',
    deathDate: '2023-10-07',
    deathPlace: { '@type': 'Place', name: lang === 'he' ? 'צומת שער הנגב' : 'Sha’ar HaNegev Junction, Israel' },
    homeLocation: { '@type': 'Place', name: lang === 'he' ? 'צורית, הגליל' : 'Tzurit, Galilee, Israel' },
    jobTitle: lang === 'he' ? 'לוחם ביחידת הימ״מ' : 'Fighter in the Yamam (Israel Police counter-terror unit)',
    url: absoluteUrl(PAGES.ourDror[lang]),
    image: absoluteUrl(DEFAULT_IMAGE.url),
    sameAs: [LINKS.izkor, LINKS.remember],
  }
}

export function websiteLd(lang: Lang) {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: SITE_URL,
    name: t('siteName', lang),
    inLanguage: ['he-IL', 'en'],
    publisher: { '@id': ORG_ID },
    about: { '@id': PERSON_ID },
  }
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  }
}

export function articleLd(a: {
  type: 'NewsArticle' | 'Article'
  lang: Lang
  path: string
  title: string
  description: string
  datePublished: string
  dateModified: string
  image?: string | null
  author?: string | null
}) {
  return {
    '@type': a.type,
    headline: a.title,
    description: a.description,
    inLanguage: a.lang === 'he' ? 'he-IL' : 'en',
    datePublished: a.datePublished,
    dateModified: a.dateModified,
    mainEntityOfPage: absoluteUrl(a.path),
    url: absoluteUrl(a.path),
    image: [a.image ? (a.image.startsWith('http') ? a.image : SITE_URL + a.image) : absoluteUrl(DEFAULT_IMAGE.url)],
    author: a.author ? { '@type': 'Person', name: a.author } : { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    about: { '@id': PERSON_ID },
  }
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } })),
  }
}

/** Ma'alot Dror, the memorial site being built in Tzurit. */
export function placeLd(lang: Lang) {
  return {
    '@type': ['LandmarksOrHistoricalBuildings', 'TouristAttraction'],
    '@id': `${SITE_URL}/#maalot-dror`,
    name: lang === 'he' ? 'מעלות דרור' : 'Ma’alot Dror',
    alternateName: lang === 'he' ? 'Ma’alot Dror' : 'מעלות דרור',
    description:
      lang === 'he'
        ? 'אתר הנצחה, חינוך וקהילה לזכרו של רס״מ דרור אלטון ז״ל, על שלוחה סלעית בצורית שבגליל המערבי.'
        : 'A memorial, education and community site in memory of SFC Dror Altun, on a rocky ridge in Tzurit, Western Galilee.',
    url: absoluteUrl(PAGES.memorialSite[lang]),
    image: absoluteUrl('/images/2025/06/theme-picture-2174.jpg'),
    geo: { '@type': 'GeoCoordinates', latitude: 32.9007461, longitude: 35.2549388 },
    address: { '@type': 'PostalAddress', addressLocality: lang === 'he' ? 'צורית' : 'Tzurit', addressRegion: lang === 'he' ? 'הגליל המערבי' : 'Western Galilee', addressCountry: 'IL' },
    founder: { '@id': ORG_ID },
    about: { '@id': PERSON_ID },
  }
}

/** Renders one JSON-LD graph. Pass any of the builders above. */
export function JsonLd({ items }: { items: object[] }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': items }).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
