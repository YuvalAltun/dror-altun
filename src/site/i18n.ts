import type { Lang } from '../fields/shared'

/** The fixed pages of the site and their address in each language. */
export const PAGES = {
  home: { he: '/', en: '/en/home/' },
  ourDror: { he: '/דרורי-שלנו/', en: '/en/our-dror/' },
  memorialSite: { he: '/אתר-ההנצחה/', en: '/en/memorial-site/' },
  stories: { he: '/משפחה-וחברים-מספרים/', en: '/en/family-and-friends-share-stories/' },
  news: { he: '/מה-חדש/', en: '/en/whats-new/' },
  foundation: { he: '/העמותה/', en: '/en/the-foundation/' },
  donorPortfolio: { he: '/תיק-תורם/', en: '/en/donor-portfolio/' },
  donate: { he: '/donate/', en: '/en/give/' },
  accessibility: { he: '/הצהרת-נגישות/', en: '/en/accessibility-statement/' },
  privacy: { he: '/מדיניות-פרטיות/', en: '/en/privacy-policy/' },
} as const satisfies Record<string, Record<Lang, string>>

export type PageKey = keyof typeof PAGES

export const href = (key: PageKey, lang: Lang) => PAGES[key][lang]

/** External links used across the site. */
export const LINKS = {
  donateQuick: 'https://pay.grow.link/ODE0MDc~2174c9d8ea165be807536781dc417af3-NDM4MDkwMA',
  donateTax: { he: 'https://my.givingtech.org/he/fundme/FORDRORSMEMORY', en: 'https://my.givingtech.org/en/fundme/FORDRORSMEMORY' },
  instagram: 'https://www.instagram.com/dror.altun.memorial',
  facebook: 'https://www.facebook.com/profile.php?id=61595861584815',
  whatsapp: 'https://wa.me/972584987243',
  email: 'itzik@dror-altun.co.il',
  spotify: 'https://open.spotify.com/playlist/4qGfB3Xc4xARsKbvOLaGQg',
  youtubeFilm: 'https://www.youtube.com/watch?v=LuRpK44wl4o',
  izkor:
    'https://www.izkor.gov.il/fallen/%D7%93%D7%A8%D7%95%D7%A8%20%D7%90%D7%9C%D7%98%D7%95%D7%9F/en_601b722d0c433b3020960045aca0c28e',
  remember: 'https://remember.bio/he/remember_pages/רסמ-דרור-אלטון/',
} as const

export const LOGO = '/images/2024/12/Untitled-design2.png'

const STRINGS = {
  siteName: { he: 'בדרכי – דרור אלטון', en: 'BeDarki – Dror Altun' },
  logoAlt: { he: 'בדרכי – ע״ש דרור אלטון', en: 'BeDarki – in memory of Dror Altun' },
  orgName: { he: 'עמותת ״בדרכי״ ע״ש דרור אלטון', en: 'BeDarki Foundation in memory of Dror Altun' },
  address: { he: 'רחוב התמר 3, ת.ד. 10, צורית 2010400', en: '3 Hatamar St., P.O. Box 10, Tzurit 2010400, Israel' },
  mainNav: { he: 'ניווט ראשי', en: 'Main navigation' },
  donateQuick: { he: 'תרומה מהירה ללא זיכוי מס', en: 'Quick donation, no tax receipt' },
  donateTax: { he: 'תרומה עם אפשרות לזיכוי מס', en: 'Donate with tax-receipt option' },
  instagram: { he: 'אינסטגרם', en: 'Instagram' },
  facebook: { he: 'פייסבוק', en: 'Facebook' },
  whatsapp: { he: 'וואטסאפ', en: 'WhatsApp' },
  otherLang: { he: 'EN', en: 'עברית' },
  otherLangFooter: { he: 'English', en: 'עברית' },
  menu: { he: 'תפריט', en: 'Menu' },
  closeMenu: { he: 'סגירת התפריט', en: 'Close menu' },
  pages: { he: 'עמודים', en: 'Pages' },
  onThisPage: { he: 'בעמוד הזה', en: 'On this page' },
  backToTop: { he: 'חזרה למעלה', en: 'Back to top' },
  followUs: { he: 'עקבו אחרינו', en: 'Follow us' },
  home: { he: 'בית', en: 'Home' },
  skipToContent: { he: 'דילוג לתוכן', en: 'Skip to content' },
  allNews: { he: 'לכל העדכונים', en: 'All updates' },
  allStories: { he: 'לכל הסיפורים', en: 'All stories' },
  backToNews: { he: 'חזרה ל"מה חדש"', en: 'Back to “What’s new”' },
  backToStories: { he: 'חזרה לסיפורים', en: 'Back to the stories' },
  readMore: { he: 'לקריאה', en: 'Read' },
  readUpdate: { he: 'לקריאת העדכון', en: 'Read the update' },
  hebrewOnly: { he: '', en: 'This item is available in Hebrew only.' },
  raised: { he: 'נאסף', en: 'Raised' },
  goal: { he: 'היעד', en: 'Goal' },
  asOf: { he: 'נכון ל־', en: 'As of ' },
} as const satisfies Record<string, Record<Lang, string>>

export type StringKey = keyof typeof STRINGS
export const t = (key: StringKey, lang: Lang): string => STRINGS[key][lang]

/** Header navigation (the same items on every page). */
export const NAV: { key: PageKey; label: Record<Lang, string>; hash?: string }[] = [
  { key: 'ourDror', label: { he: 'דרורי שלנו', en: 'Our Dror' } },
  { key: 'memorialSite', label: { he: 'מעלות דרור', en: 'Ma’alot Dror' } },
  { key: 'stories', label: { he: 'משפחה וחברים מספרים', en: 'Family & Friends Share' } },
  { key: 'news', label: { he: 'מה חדש', en: 'What’s new' } },
  { key: 'foundation', label: { he: 'העמותה', en: 'The Foundation' } },
  { key: 'foundation', label: { he: 'צור קשר', en: 'Contact' }, hash: 'contact' },
]

export const dir = (lang: Lang) => (lang === 'he' ? 'rtl' : 'ltr')

/** Format a date the way the site shows it: 26.10.2026 (he) / Oct 26, 2026 (en) */
export function formatDate(date: string | Date, lang: Lang): string {
  const d = new Date(date)
  if (lang === 'en')
    return new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jerusalem', month: 'short', day: 'numeric', year: 'numeric' }).format(d)
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jerusalem',
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
  }).formatToParts(d)
  const get = (t: string) => parts.find((p) => p.type === t)?.value
  return `${Number(get('day'))}.${Number(get('month'))}.${get('year')}`
}

/** 1,780,000 ₪ (he) / ₪1,780,000 (en) */
export function formatShekels(n: number, lang: Lang): string {
  const s = n.toLocaleString('en-US')
  return lang === 'he' ? `${s} ₪` : `₪${s}`
}
