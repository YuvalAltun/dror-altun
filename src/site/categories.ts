import type { Lang } from '../fields/shared'

type Cat = { value: string; he: string; en: string }

export const NEWS_CATEGORIES: Cat[] = [
  { value: 'site', he: 'מעלות דרור', en: 'Ma’alot Dror' },
  { value: 'memory', he: 'הנצחה', en: 'Remembrance' },
  { value: 'media', he: 'בתקשורת', en: 'In the media' },
  { value: 'foundation', he: 'העמותה', en: 'Foundation' },
]

export const STORY_CATEGORIES: Cat[] = [
  { value: 'fam', he: 'משפחה', en: 'Family' },
  { value: 'unit', he: 'יחידה וצבא', en: 'Unit & Army' },
  { value: 'friends', he: 'חברים', en: 'Friends' },
]

export const GALLERY_CATEGORIES: Cat[] = [
  { value: 'child', he: 'ילדות', en: 'Childhood' },
  { value: 'family', he: 'משפחה', en: 'Family' },
  { value: 'trips', he: 'טיולים', en: 'Trips' },
  { value: 'unit', he: 'צבא וימ״מ', en: 'Army & Yamam' },
  { value: 'friends', he: 'חברים', en: 'Friends' },
  { value: 'memory', he: 'הנצחה', en: 'Remembrance' },
]

/** Options for a Payload select field (admin labels in both languages). */
export const selectOptions = (cats: Cat[]) => cats.map((c) => ({ value: c.value, label: { he: c.he, en: c.en } }))

/** Filter chips for the site: "all" first. */
export const filterChips = (cats: Cat[], lang: Lang) => [
  { value: 'all', label: lang === 'en' ? 'All' : 'הכל' },
  ...cats.map((c) => ({ value: c.value, label: c[lang] })),
]
