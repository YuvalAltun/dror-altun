import { getFundraising, getNews, getStories } from '../../site/data'
import { getFaq } from '../../site/faq'
import { PAGES } from '../../site/i18n'
import { PAGE_MODULES } from '../../site/pages'
import { absoluteUrl } from '../../site/urls'

export const revalidate = 3600

/**
 * /llms.txt – a plain-text guide to the site for AI assistants and answer engines
 * (https://llmstxt.org): what the site is about and where the key content lives.
 */
export async function GET() {
  const [news, stories, fund] = await Promise.all([getNews('en', 20), getStories('en'), getFundraising()])
  const faq = getFaq('en', fund)
  const page = (k: keyof typeof PAGES) =>
    `- [${PAGE_MODULES[k].meta.en.title}](${absoluteUrl(PAGES[k].en)}) (Hebrew: ${absoluteUrl(PAGES[k].he)}): ${PAGE_MODULES[k].meta.en.description}`
  const body = `# BeDarki – in memory of Dror Altun

> Memorial website of SFC (Rasam) Dror Altun (דרור אלטון), 1994–2023, a fighter in the Yamam – the Israel Police national counter-terrorism unit – from Tzurit in the Galilee. On October 7, 2023 he was among the first to the fight, neutralised an explosive device with his bare hands to protect his teammates, and fell at Sha'ar HaNegev junction. He left behind his wife Clil, his young son Erez, his parents Avi and Ruti, siblings, family and friends. The BeDarki Foundation (עמותת "בדרכי") is building Ma'alot Dror (מעלות דרור), a memorial, education and community site on a rocky ridge in Tzurit.

The site is in Hebrew (primary) and English. Donations: ${absoluteUrl(PAGES.donate.en)}

## Questions and answers
${faq.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

## Main pages
${(['home', 'ourDror', 'memorialSite', 'stories', 'news', 'foundation', 'donorPortfolio', 'donate'] as const).map(page).join('\n')}

## Latest news
${news.map((n) => `- [${n.title}](${absoluteUrl(n.path)}) (${n.date.slice(0, 10)}): ${n.excerpt}`).join('\n')}

## Family & friends share (stories)
${stories.map((s) => `- [${s.title}](${absoluteUrl(s.path)})${s.role ? ` – ${s.name}, ${s.role}` : ''}`).join('\n')}

## Contact
- Email: itzik@dror-altun.co.il
- WhatsApp: +972-58-4987243
- Address: 3 Hatamar St., P.O. Box 10, Tzurit 2010400, Israel
`
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}
