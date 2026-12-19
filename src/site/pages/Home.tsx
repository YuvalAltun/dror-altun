import Image from 'next/image'
import Link from 'next/link'

import type { Lang } from '../../fields/shared'
import { DonateLinks } from '../components/Header'
import { FundraisingBars } from '../components/FundraisingBars'
import {
  ChevronDownIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MusicIcon,
  PlayIcon,
  WhatsAppIcon,
} from '../components/Icons'
import { getFundraising, getGallery, getGalleryCount, getHomeStories, getNews } from '../data'
import { LINKS, LOGO, formatDate, formatShekels, href, t } from '../i18n'
import { encodePath } from '../urls'
import type { PageMeta } from './types'
import styles from './Home.module.css'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "בדרכי – זוכרים את דרור אלטון ז״ל, לוחם הימ״מ", description: "אתר ההנצחה של רס״מ דרור אלטון ז״ל, לוחם הימ״מ מצורית שנפל ב־7 באוקטובר 2023. סיפור חייו, סיפורים של משפחה וחברים, והקמת ״מעלות דרור״ – אתר הנצחה וחינוך בגליל." },
  en: { title: "BeDarki – Remembering Dror Altun, Yamam fighter", description: "In memory of SFC Dror Altun, a Yamam fighter from Tzurit who fell on October 7, 2023. His life story, words from family and friends, and Ma’alot Dror – a memorial and education site in the Galilee." },
}

const FILM = 'https://www.youtube.com/watch?v=LuRpK44wl4o'

type Milestone = { when: string; what: string; done?: boolean }

const T = {
  he: {
    heroAlt: 'דרור אלטון מחייך בין העצים',
    rank: 'רס״מ דרור אלטון ז״ל, לוחם הימ״מ',
    h1: 'זוכרים את דרורי שלנו',
    years: '1994–2023',
    intro: (
      <>
        ילד של חופש מצורית שבגליל, אח, חבר, בן זוג ואבא. אנחנו מקימים לזכרו את <b>״מעלות דרור״</b> – אתר הנצחה וחינוך
        על שלוחה סלעית מול נוף הגליל שאהב.
      </>
    ),
    meet: 'הכירו את דרור',
    scroll: 'גללו למטה',
    raisedOf: 'מתוך',

    ridgeH2: 'מהשלוחה בצורית – אל אתר שיחנך דורות',
    ridgeP: 'אתר שישתלב בשטח הסלעי בלי לפצוע את הנוף: צומת שבילים למטיילים ולרוכבים, מפלסים וחצרות שבכל אחד מהם ערך שהיה קרוב לדרור.',
    aerialAlt: 'הדמיית אתר מעלות דרור על השלוחה בצורית',
    aerialPlay: 'צפייה בסרטון: צורית מהאוויר',
    aerialTitle: 'מבט מהאתר',
    aerialCaption: 'צורית והשלוחה מהאוויר. סרטון רחפן עדכני בקרוב.',
    aboutSite: 'על האתר המתוכנן',

    standH2: 'איפה אנחנו עומדים',
    goalPre: 'היעד: ',
    goalPost: ' להקמת האתר ולמיזמי ההנצחה',
    milestonesLabel: 'אבני דרך',
    milestones: [
      { when: 'יולי 2026', what: 'חצינו 20% מהיעד', done: true },
      { when: 'אוקטובר 2026', what: 'הקבלן עלה לשטח: ניקוי, פריצת דרכים, פינוי סלעים וסלילת שבילים. הוזמן חיבור חשמל, הותקנו מונה וקו מים.', done: true },
      { when: 'נובמבר 2026', what: 'תשתית קיר טיפוס הבולדרים כבר מוכנה', done: true },
      { when: 'עד אמצע דצמבר 2026', what: 'השלמת עבודות התשתיות' },
      { when: '25 בדצמבר 2026', what: 'הנחת אבן הפינה' },
      { when: 'השלב הבא', what: 'גדרות ומעקות בטיחות, כולל גשרון תלוי' },
      { when: 'אחר כך', what: 'התקנת הפרגולות' },
    ] as Milestone[],
    done: 'הושלם',
    worksAlt: 'עבודות תשתית בשטח, אוקטובר 2026',
    signAlt: 'השלט ׳כאן מוקם אתר מעלות דרור׳',
    everyShekel: 'כל שקל הופך לאבן, לעץ ולספסל במקום שבו ילדים, חיילים ומטיילים יפגשו את דרור.',
    portfolioAlt: 'שער תיק התורם',
    portfolio: 'תיק התורם (PDF)',

    filmTitle: 'הסרט: מעלות דרור',
    filmLen: 'הסרט, 3:52 דקות',
    filmH2: '״מעט מן האור דוחה הרבה מן החושך״',
    filmLead: 'יומיים לפני 7 באוקטובר אמר דרור לאמו:',
    filmQuoteHe: '״אמא, אני אדם מאושר. יש לי אשה וילד שאני אוהב, משפחה נהדרת, חברים טובים, אני משרת ביחידה שאני אוהב… טוב לי.״',
    filmQuoteTr: '',
    filmP: 'ההורים, כליל, חברים ולוחמים מספרים על דרור ועל המקום שאנחנו בונים לזכרו.',
    chaptersLabel: 'פרקים בסרט',
    chapters: [
      { label: 'מי היה דרור', time: '0:00', t: 0 },
      { label: '7 באוקטובר', time: '0:49', t: 49 },
      { label: 'ההורים על מעלות דרור', time: '2:12', t: 132 },
    ],
    eulogies: 'לדברים שנשאו באזכרה',

    lifeH2: 'ילד של חופש, נער עם חלומות גדולים, לוחם שראה בשליחות ערך',
    lifeP1: 'דרור גדל בצורית שבגליל, בין שבילים ירוקים, אהבת טבע ואנשים. בכל מקום שבו דרך – בבית, בצבא, על מגרש הכדורגל או בלהקת המחול – הוא היה כולו נוכח, כולו נתינה, כולו דרור.',
    lifeQuoteHe: '״אני תמיד פה להיות ידיים שמושכות למעלה, או מנוע דוחף קדימה״',
    lifeQuoteTr: '',
    lifeP2: 'ב־7 באוקטובר 2023 יצא מהראשונים לקרב, נטרל בידיים חשופות מטען שאיים על חבריו, ונפל בצומת שער הנגב. הוא השאיר אחריו את כליל, את ארז הקטן, הורים, אחים, משפחה וחברים.',
    lifeStory: 'לסיפור חייו',
    izkor: 'דרור באתר יזכור',
    izkorUrl: LINKS.izkor as string,
    remember: 'דרור באתר Remember',
    lifePhotos: [
      { src: '/images/2026/07/WhatsApp-Image-2026-07-08-at-22.14.28.jpeg', w: 900, h: 1600, alt: 'דרור כילד, עם תיק לבית הספר' },
      { src: '/images/2025/05/דרור-יחידה.jpeg', w: 1600, h: 1066, alt: 'דרור במדי הימ״מ' },
      { src: '/images/2025/05/בהריון.jpg', w: 1067, h: 1600, alt: 'דרור וכליל לפני לידת ארז' },
      { src: '/images/2025/05/IMG-20231027-WA0030.jpg', w: 1600, h: 1440, alt: 'דרור וארז על כתפיו – ׳ברור אני בא אחי׳' },
    ],

    momentsH2: 'רגעים',
    fullGallery: (n: number) => `לגלריה המלאה – ${n} תמונות`,
    momentsLabel: 'תמונות מחייו של דרור',
    momentAlt: 'רגע מחייו של דרור',

    storiesH2: 'משפחה וחברים מספרים',
    q: ['״', '״'],
    fullStory: 'לסיפור המלא ←',
    shareStory: 'יש לכם סיפור על דרור? שתפו',

    foundationH2: 'עמותת ״בדרכי״',
    foundationP1: 'עמותת ההנצחה פועלת מתוך שליחות והערכה עמוקה למורשתו של לוחם הימ״מ רס״מ דרור אלטון ז״ל.',
    foundationP2: 'אנו מחויבים להנחלת ערכיו – אומץ, מסירות ונתינה – באמצעות פעילויות חינוכיות, אירועים קהילתיים ואתר הנצחה ייחודי. הצטרפו אלינו להוקיר את זכרו ולשמר את המורשת לדורות הבאים.',
    foundationMore: 'לקריאה נוספת על העמותה',

    newsH2: 'מה חדש',

    playlistKicker: 'הפלייליסט של דרור',
    playlistH2: 'השירים שהאזין להם מזדמזמים באוזני אוהביו',
    playlistP: 'השירים שדרור אהב – לטיול, לנסיעה, לרגע של געגוע.',
    spotify: 'האזינו בספוטיפיי',
    playlistTitle: 'הפלייליסט של דרור',

    contactH2: 'בואו נשמור על קשר',
    contactP: 'עדכונים מהשטח, אירועים ופעילויות – ואפשר תמיד לפנות אלינו ישירות.',
    followIg: 'עקבו באינסטגרם',
    joinFb: 'הצטרפו בפייסבוק',
    whatsapp: 'וואטסאפ, ',
    phone: '058-4987243',
    playlist: 'הפלייליסט של דרור',
  },
  en: {
    heroAlt: 'Dror Altun smiling among the trees',
    rank: 'Adv. Staff Sgt. Maj. Dror Altun, of blessed memory, Yamam fighter',
    h1: 'Remembering our Drori',
    years: '1994–2023',
    intro: (
      <>
        A free-spirited child from Tzurit in the Galilee, a brother, a friend, a husband and a father. In his memory we are
        building <b>“Ma’alot Dror”</b> – a memorial and education site on a rocky ridge facing the Galilee landscape he
        loved.
      </>
    ),
    meet: 'Meet Dror',
    scroll: 'Scroll down',
    raisedOf: 'of',

    ridgeH2: 'From a ridge in Tzurit – to a site that will teach generations',
    ridgeP: 'A site that blends into the rocky terrain without harming the landscape: a junction of hiking and cycling trails, with levels and courtyards each dedicated to a value close to Dror’s heart.',
    aerialAlt: 'Illustration of the planned Ma’alot Dror site on the ridge in Tzurit',
    aerialPlay: 'Watch the video: Tzurit from the air',
    aerialTitle: 'View from the site',
    aerialCaption: 'Tzurit and the ridge from the air. New drone footage coming soon.',
    aboutSite: 'About the planned site',

    standH2: 'Where we stand',
    goalPre: 'Goal: ',
    goalPost: ' to build the site and fund memorial projects',
    milestonesLabel: 'Milestones',
    milestones: [
      { when: 'July 2026', what: 'we crossed 20% of the goal', done: true },
      { when: 'October 2026', what: 'the contractor began work on site: clearing, opening roads, removing rocks and paving trails. Electricity was ordered; a meter and a water line were installed.', done: true },
      { when: 'November 2026', what: 'the infrastructure for the bouldering wall is ready', done: true },
      { when: 'By mid-December 2026', what: 'completing the infrastructure works' },
      { when: 'December 25, 2026', what: 'laying the cornerstone' },
      { when: 'Next step', what: 'fences and safety railings, including a small suspension bridge' },
      { when: 'After that', what: 'installing the pergolas' },
    ] as Milestone[],
    done: 'Done',
    worksAlt: 'Infrastructure works on site, October 2026',
    signAlt: 'The sign: “Ma’alot Dror is being built here”',
    everyShekel: 'Every shekel becomes a stone, a tree and a bench in a place where children, soldiers and hikers will meet Dror.',
    portfolioAlt: 'Donor portfolio cover',
    portfolio: 'Donor portfolio (PDF)',

    filmTitle: 'Film: Ma’alot Dror',
    filmLen: 'The film, 3:52',
    filmH2: '“A little light dispels much darkness”',
    filmLead: 'Two days before October 7, Dror told his mother:',
    filmQuoteHe: '״אמא, אני אדם מאושר. יש לי אשה וילד שאני אוהב, משפחה נהדרת, חברים טובים, אני משרת ביחידה שאני אוהב… טוב לי.״',
    filmQuoteTr: '“Mom, I’m a happy man. I have a wife and a child I love, a wonderful family, good friends, I serve in a unit I love… life is good.”',
    filmP: 'His parents, Clil, friends and fellow fighters talk about Dror and the place we are building in his memory.',
    chaptersLabel: 'Film chapters',
    chapters: [
      { label: 'Who Dror was', time: '0:00', t: 0 },
      { label: 'October 7', time: '0:49', t: 49 },
      { label: 'His parents on Ma’alot Dror', time: '2:12', t: 132 },
    ],
    eulogies: 'Words spoken at the memorial',

    lifeH2: 'A free-spirited child, a young man with big dreams, a fighter who saw true value in his mission',
    lifeP1: 'Dror grew up in Tzurit in the Galilee, among green paths, with a love of nature and people. Everywhere he went – at home, in the army, on the soccer field or in the dance troupe – he was fully present, all giving, all Dror.',
    lifeQuoteHe: '״אני תמיד פה להיות ידיים שמושכות למעלה, או מנוע דוחף קדימה״',
    lifeQuoteTr: '“I’m always here to be the hands that pull you up, or the engine that pushes forward.” – in Dror’s own words',
    lifeP2: 'On October 7, 2023 he was among the first to go into battle, neutralized with bare hands an explosive device that threatened his comrades, and fell at the Sha’ar HaNegev junction. He left behind Clil, little Erez, parents, brothers, family and friends.',
    lifeStory: 'His life story',
    izkor: 'Dror on Yizkor',
    izkorUrl: 'https://www.izkor.gov.il/en/fallen/Dror%20Altun/en_601b722d0c433b3020960045aca0c28e',
    remember: 'Dror on Remember',
    lifePhotos: [
      { src: '/images/2026/07/WhatsApp-Image-2026-07-08-at-22.14.28.jpeg', w: 900, h: 1600, alt: 'Dror as a boy, with his school bag' },
      { src: '/images/2025/05/דרור-יחידה.jpeg', w: 1600, h: 1066, alt: 'Dror in Yamam uniform' },
      { src: '/images/2025/05/בהריון.jpg', w: 1067, h: 1600, alt: 'Dror and Clil before Erez was born' },
      { src: '/images/2025/05/IMG-20231027-WA0030.jpg', w: 1600, h: 1440, alt: 'Dror with Erez on his shoulders – “I’m coming, brother”' },
    ],

    momentsH2: 'Moments',
    fullGallery: (n: number) => `Full gallery – ${n} photos`,
    momentsLabel: 'Photos from Dror’s life',
    momentAlt: 'A moment from Dror’s life',

    storiesH2: 'Family & Friends Share',
    q: ['“', '”'],
    fullStory: 'Read the full story →',
    shareStory: 'Have a story about Dror? Share it',

    foundationH2: 'The “BeDarki” Foundation',
    foundationP1: 'The memorial foundation is based on a sense of mission and deep appreciation for the legacy of Yamam fighter Advanced Staff Sergeant Major Dror Altun of blessed memory.',
    foundationP2: 'We are committed to perpetuating his values – courage, devotion and giving – through educational activities, community events and a unique memorial site. Join us in honoring his memory and preserving his legacy for future generations.',
    foundationMore: 'More about the foundation',

    newsH2: 'What’s new',

    playlistKicker: 'Dror’s playlist',
    playlistH2: 'The songs he listened to still echo in the ears of his loved ones',
    playlistP: 'The songs Dror loved – for a hike, a drive, a moment of longing.',
    spotify: 'Listen on Spotify',
    playlistTitle: 'Dror’s playlist',

    contactH2: 'Let’s stay in touch',
    contactP: 'Updates from the site, events and activities – and you can always reach us directly.',
    followIg: 'Follow on Instagram',
    joinFb: 'Join us on Facebook',
    whatsapp: 'WhatsApp, ',
    phone: '+972-58-4987243',
    playlist: 'Dror’s playlist',
  },
}

const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "As of" date of the fundraising figures: 02.12.2026 (he) / Dec 2, 2026 (en). */
function asOfDate(date: string, lang: Lang): string {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jerusalem',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
    .format(new Date(date))
    .split('-')
  return lang === 'he' ? `${d}.${m}.${y}` : `${MONTHS_EN[Number(m) - 1]} ${Number(d)}, ${y}`
}

/** Wrap a quote in the language's quotation marks (dropping any it already has). */
function quoted(text: string, lang: Lang): string {
  const [open, close] = T[lang].q
  return open + text.trim().replace(/^["“”״'׳]+|["“”״'׳]+$/g, '') + close
}

/** A handwritten Hebrew quote; on the English page it is followed by its translation. */
function HandQuote({ lang, he, tr, big }: { lang: Lang; he: string; tr: string; big?: boolean }) {
  const cls = `hand ${styles.handQuote}${big ? ` ${styles.big}` : ''}`
  if (lang === 'he') return <blockquote className={cls}>{he}</blockquote>
  return (
    <blockquote className={styles.quoteBlock}>
      <p className={cls} lang="he" dir="rtl">
        {he}
      </p>
      <p className={styles.translation}>{tr}</p>
    </blockquote>
  )
}

export default async function Home({ lang }: { lang: Lang }) {
  const tx = T[lang]
  const [fund, photos, galleryCount, stories, news] = await Promise.all([
    getFundraising(),
    getGallery(lang, true),
    getGalleryCount(),
    getHomeStories(lang),
    getNews(lang, 3),
  ])
  const ourDror = encodePath(href('ourDror', lang))
  const gallery = `${ourDror}#gallery`
  const storiesHref = encodePath(href('stories', lang))

  return (
    <>
      {/* Hero */}
      <section className={styles.hero} data-hero>
        <Image
          className={`hero-bg ${styles.heroBg}`}
          src="/images/2025/03/dror_header.png"
          alt={tx.heroAlt}
          fill
          priority
          sizes="100vw"
        />
        <div className={styles.heroShade} aria-hidden />
        <div className={styles.heroInner}>
          <div className={`hero-text ${styles.heroText}`}>
            <p className={styles.rank}>{tx.rank}</p>
            <h1 className={styles.h1}>{tx.h1}</h1>
            <p className={styles.years}>{tx.years}</p>
            <p className={styles.intro}>{tx.intro}</p>
            <div className={styles.buttons}>
              <a className="btn btn-gold btn-lg" href={LINKS.donateQuick} target="_blank" rel="noopener">
                {t('donateQuick', lang)}
              </a>
              <a className="btn btn-dark btn-lg" href={LINKS.donateTax[lang]}>
                {t('donateTax', lang)}
              </a>
              <Link className={styles.meet} href={ourDror}>
                {tx.meet}
              </Link>
            </div>
          </div>
        </div>
        <a href="#where-we-stand" className={styles.heroFund}>
          <span className={styles.heroFundText}>
            {t('raised', lang)} <b>{formatShekels(fund.raised, lang)}</b> {tx.raisedOf} {formatShekels(fund.goal, lang)}
          </span>
          <span className={styles.heroFundBar} aria-hidden>
            <i style={{ inlineSize: `${Math.min(100, fund.percent)}%` }} />
          </span>
          <span className={styles.heroFundPct}>{fund.percent}%</span>
          <span className={styles.heroFundMore}>
            {tx.standH2}
            <ChevronDownIcon size={18} />
          </span>
        </a>
        <svg className={styles.ridge} aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" focusable={false}>
          <path d="M0 60V44h140v-8h120v-10h160v8h110v-14h170v10h130v-16h150v12h120v-8h140v10h100v-6h100v38z" />
        </svg>
      </section>

      {/* From the ridge in Tzurit */}
      <section id="next" className={styles.ridgeSection}>
        <div className="container">
          <h2 className={`blaze ${styles.h2Big}`}>{tx.ridgeH2}</h2>
          <p className={styles.lead}>{tx.ridgeP}</p>
          <div className={styles.aerial}>
            <Image
              src="/images/2026/11/WhatsApp-Image-2026-11-29-at-19.31.57.jpeg"
              alt={tx.aerialAlt}
              fill
              sizes="(max-width: 1288px) 100vw, 1240px"
            />
            <div className={styles.aerialShade} aria-hidden />
            <a className={styles.play} href={LINKS.youtubeFilm} aria-label={tx.aerialPlay}>
              <PlayIcon size={34} />
            </a>
            <div className={styles.aerialBar}>
              <div>
                <p className={styles.aerialTitle}>{tx.aerialTitle}</p>
                <p className={styles.aerialCaption}>{tx.aerialCaption}</p>
              </div>
              <Link className={styles.aerialLink} href={encodePath(href('memorialSite', lang))}>
                {tx.aboutSite}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Where we stand */}
      <section id="where-we-stand" className={styles.standSection}>
        <div className={`container topo ${styles.stand}`}>
          <div className="split top">
            <div>
              <h2 className={`h2 ${styles.light}`}>{tx.standH2}</h2>
              <p className={styles.goal}>
                {tx.goalPre}
                <b>{formatShekels(fund.goal, lang)}</b>
                {tx.goalPost}
              </p>
              <p className={styles.raised}>
                <span>
                  {t('raised', lang)}: {formatShekels(fund.raised, lang)}
                </span>
                <span>{fund.percent}%</span>
              </p>
              <FundraisingBars data={fund} lang={lang} />
              {fund.asOf && (
                <p className={styles.asOf}>
                  {t('asOf', lang)}
                  <time dateTime={fund.asOf}>{asOfDate(fund.asOf, lang)}</time>
                </p>
              )}
              <ol className={styles.milestones} aria-label={tx.milestonesLabel}>
                {tx.milestones.map((m) => (
                  <li key={m.when} data-done={m.done ? '' : undefined}>
                    <span className={m.done ? styles.check : styles.todo} aria-hidden>
                      {m.done ? '✓' : ''}
                    </span>
                    <div>
                      {m.done && <span className="visually-hidden">{tx.done}: </span>}
                      <b>{m.when}</b> – {m.what}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className={styles.pgrid}>
              <Image
                className={styles.pWide}
                src="/images/2026/10/WhatsApp-Image-2026-10-26-at-22.54.01.jpeg"
                alt={tx.worksAlt}
                width={1600}
                height={900}
                sizes="(max-width: 820px) 100vw, 560px"
              />
              <Image
                className={styles.pTall}
                src="/images/2026/10/WhatsApp-Image-2026-10-26-at-22.53.42.jpeg"
                alt={tx.signAlt}
                width={720}
                height={1600}
                sizes="(max-width: 640px) 100vw, (max-width: 820px) 50vw, 280px"
              />
              <div className={styles.pbox}>
                <p>{tx.everyShekel}</p>
                <DonateLinks lang={lang} />
                <Link className={styles.portfolio} href={encodePath(href('donorPortfolio', lang))}>
                  <Image
                    src="/images/2026/05/Screenshot-2026-05-31-183529-e1780243020804.png"
                    alt={tx.portfolioAlt}
                    width={981}
                    height={568}
                    sizes="64px"
                  />
                  <span>{tx.portfolio}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The film */}
      <section id="film" className={`topo ${styles.filmSection}`}>
        <div className="container split">
          <div className={styles.video}>
            <iframe
              src="https://www.youtube-nocookie.com/embed/LuRpK44wl4o?rel=0"
              title={tx.filmTitle}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
          <div>
            <p className={styles.kicker}>{tx.filmLen}</p>
            <h2 className={`blaze ${styles.h2Big}`}>{tx.filmH2}</h2>
            <p className={styles.p18}>{tx.filmLead}</p>
            <HandQuote lang={lang} he={tx.filmQuoteHe} tr={tx.filmQuoteTr} big />
            <p className={styles.p18}>{tx.filmP}</p>
            <ul className={styles.chapters} aria-label={tx.chaptersLabel}>
              {tx.chapters.map((c) => (
                <li key={c.t}>
                  <a href={c.t ? `${FILM}&t=${c.t}s` : FILM}>
                    <span>{c.label}</span>
                    <span className={styles.time}>{c.time}</span>
                  </a>
                </li>
              ))}
            </ul>
            <Link className={styles.textLink} href={storiesHref}>
              {tx.eulogies}
            </Link>
          </div>
        </div>
      </section>

      {/* A free-spirited child… */}
      <section id="about" className={styles.lifeSection}>
        <div className="container split">
          <div>
            <h2 className={`blaze ${styles.h2Big}`}>{tx.lifeH2}</h2>
            <p className={styles.p18}>{tx.lifeP1}</p>
            <HandQuote lang={lang} he={tx.lifeQuoteHe} tr={tx.lifeQuoteTr} />
            <p className={styles.p18}>{tx.lifeP2}</p>
            <div className={styles.buttons}>
              <Link className={`btn ${styles.btnGreen}`} href={ourDror}>
                {tx.lifeStory}
              </Link>
              <a className={`btn btn-ghost ${styles.btn700}`} href={tx.izkorUrl}>
                {tx.izkor}
              </a>
              <a className={`btn btn-ghost ${styles.btn700}`} href={LINKS.remember}>
                {tx.remember}
              </a>
            </div>
          </div>
          <div className={styles.lifePhotos}>
            {tx.lifePhotos.map((p, i) => (
              <Image
                key={p.src}
                src={p.src}
                alt={p.alt}
                width={p.w}
                height={p.h}
                sizes={i === 3 ? '(max-width: 820px) 100vw, 600px' : '(max-width: 820px) 33vw, 200px'}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Moments */}
      <section id="moments" className={styles.momentsSection}>
        <div className={`container ${styles.headRow}`}>
          <h2 className="h2">{tx.momentsH2}</h2>
          <Link className={styles.textLink} href={gallery}>
            {tx.fullGallery(galleryCount)}
          </Link>
        </div>
        <ul className={styles.strip} aria-label={tx.momentsLabel}>
          {photos.map((p) => (
            <li key={p.id}>
              <Link href={gallery} className={styles.moment}>
                <Image src={p.image.url} alt={p.image.alt || tx.momentAlt} fill sizes="300px" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Family & friends share */}
      {stories.length > 0 && (
        <section id="stories" className={styles.storiesSection}>
          <div className="container">
            <h2 className={`h2 ${styles.mb30}`}>{tx.storiesH2}</h2>
            <div className={styles.storyGrid}>
              {stories.map((s) => (
                <Link key={s.id} href={encodePath(s.path)} className={styles.storyCard}>
                  <figure>
                    <blockquote>{quoted(s.quote, lang)}</blockquote>
                    <figcaption>
                      {[s.name, s.role].filter(Boolean).join(', ')}
                      <span>{tx.fullStory}</span>
                    </figcaption>
                  </figure>
                </Link>
              ))}
            </div>
            <div className={`${styles.buttons} ${styles.mt26}`}>
              <Link className={`btn ${styles.btnGreen}`} href={storiesHref}>
                {t('allStories', lang)}
              </Link>
              <Link className={`btn btn-ghost ${styles.btn700}`} href={`${storiesHref}#share`}>
                {tx.shareStory}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* The foundation */}
      <section id="foundation" className={styles.padSection}>
        <div className={`container ${styles.foundation}`}>
          <Image src={LOGO} alt="" width={180} height={180} sizes="180px" className={styles.logo} />
          <div className={styles.foundationText}>
            <h2 className={`h2 ${styles.mb12}`}>{tx.foundationH2}</h2>
            <p className={styles.p18}>{tx.foundationP1}</p>
            <p className={styles.p18}>{tx.foundationP2}</p>
            <Link className={styles.textLink} href={encodePath(href('foundation', lang))}>
              {tx.foundationMore}
            </Link>
          </div>
        </div>
      </section>

      {/* What's new */}
      {news.length > 0 && (
        <section id="news" className={styles.padSection}>
          <div className="container">
            <div className={`${styles.headRow} ${styles.mb26}`}>
              <h2 className="h2">{tx.newsH2}</h2>
              <Link className={styles.textLink} href={encodePath(href('news', lang))}>
                {t('allNews', lang)}
              </Link>
            </div>
            <div className="three">
              {news.map((n) => (
                <article key={n.id} className={`lift zoom ${styles.newsCard}`}>
                  <div className={styles.newsMedia}>
                    {n.image ? (
                      <Image src={n.image.url} alt={n.image.alt} fill sizes="(max-width: 820px) 100vw, 400px" />
                    ) : (
                      <div className={styles.placeholder} aria-hidden>
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <rect x="3" y="8" width="18" height="12" rx="2" />
                          <path d="M7 8l10-5" />
                          <circle cx="15" cy="14" r="3" />
                          <path d="M6 12h4M6 15h4" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <div className={styles.newsBody}>
                    <time dateTime={n.date}>{formatDate(n.date, lang)}</time>
                    <h3>
                      <Link href={encodePath(n.path)}>{n.title}</Link>
                    </h3>
                    {n.excerpt && <p>{n.excerpt}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Dror's playlist */}
      <section id="playlist" className={styles.padSection}>
        <div className={`container topo ${styles.playlist}`}>
          <div className={styles.playlistText}>
            <p className={styles.goldKicker}>{tx.playlistKicker}</p>
            <h2 className={`h2 ${styles.light} ${styles.playlistH2}`}>{tx.playlistH2}</h2>
            <p className={styles.playlistP}>{tx.playlistP}</p>
            <a className="btn btn-gold" href={LINKS.spotify}>
              <PlayIcon />
              {tx.spotify}
            </a>
          </div>
          <div className={styles.playlistEmbed}>
            <iframe
              src="https://open.spotify.com/embed/playlist/4qGfB3Xc4xARsKbvOLaGQg?utm_source=generator&theme=0"
              title={tx.playlistTitle}
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            />
          </div>
        </div>
      </section>

      {/* Let's stay in touch */}
      <section id="contact" className={`topo ${styles.contactSection}`}>
        <div className="container">
          <h2 className={`h2 ${styles.light} ${styles.mb8}`}>{tx.contactH2}</h2>
          <p className={styles.contactP}>{tx.contactP}</p>
          <ul className={styles.contactGrid}>
            <li>
              <a href={LINKS.instagram}>
                <InstagramIcon size={28} />
                <span>{tx.followIg}</span>
              </a>
            </li>
            <li>
              <a href={LINKS.facebook}>
                <FacebookIcon size={28} />
                <span>{tx.joinFb}</span>
              </a>
            </li>
            <li>
              <a href={LINKS.whatsapp}>
                <WhatsAppIcon size={28} />
                <span>
                  {tx.whatsapp}
                  <bdi dir="ltr">{tx.phone}</bdi>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${LINKS.email}`}>
                <MailIcon size={28} />
                <bdi dir="ltr">{LINKS.email}</bdi>
              </a>
            </li>
            <li>
              <a href={LINKS.spotify}>
                <MusicIcon size={28} />
                <span>{tx.playlist}</span>
              </a>
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}
