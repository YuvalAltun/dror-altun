import Image from 'next/image'
import { Faq } from '../components/Faq'
import type React from 'react'

import type { Lang } from '../../fields/shared'
import { FundraisingBars } from '../components/FundraisingBars'
import { DonateLinks } from '../components/Header'
import { PlayIcon } from '../components/Icons'
import { getFundraising } from '../data'
import { LINKS, formatShekels } from '../i18n'
import styles from './MemorialSite.module.css'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "מעלות דרור – אתר הנצחה, חינוך וקהילה בצורית", description: "״מעלות דרור״ – אתר הנצחה, חינוך וקהילה על שלוחה סלעית בצורית שבגליל: מה יהיה באתר, שלבי ההקמה, לאן הולכת התרומה והוראות הגעה." },
  en: { title: "Ma’alot Dror – memorial, education and community site in Tzurit", description: "Ma’alot Dror is a memorial, education and community site on a rocky ridge in Tzurit, Galilee: what it will hold, construction progress, where donations go and directions." },
}

const HERO = '/images/2025/06/theme-picture-2174.jpg'
const DIGGER = '/images/2026/10/WhatsApp-Image-2026-10-26-at-22.54.01.jpeg'
const SIGN = '/images/2026/10/WhatsApp-Image-2026-10-26-at-22.53.42.jpeg'
const PORTFOLIO_THUMB = '/images/2026/05/Screenshot-2026-05-31-183529-e1780243020804.png'
const PORTFOLIO_PDF: Record<Lang, string> = {
  he: '/images/2026/05/תיק-תורם-מעלות-דרור-בעברית-עם-אמדן.pdf',
  en: '/images/2026/06/Maalot-Dror-Donor-Portfolio.pdf',
}
const RENDERING = 'https://www.youtube-nocookie.com/embed/LuRpK44wl4o?rel=0&start=137'
const LAT_LNG = '32.9007461,35.2549388'
const NAV = [
  { key: 'waze', url: `https://waze.com/ul?ll=${LAT_LNG}&navigate=yes` },
  { key: 'gmaps', url: `https://www.google.com/maps/dir/?api=1&destination=${LAT_LNG}` },
] as const

/** Local brand-neutral icons (no third-party requests). */
const NavArrowIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable={false}>
    <path d="M21 3 3 10.5l7.5 3 3 7.5z" />
  </svg>
)
const PinIcon = () => (
  <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable={false}>
    <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
  </svg>
)

/** Budget items in thousands of ₪ (same order in both languages). */
const BUDGET = [880, 250, 210, 150, 120, 85, 75, 10]

const T = {
  he: {
    heroAlt: 'שלוחה סלעית עם ספסל ושולחן אבן, מבט אל העמק',
    kicker: 'אתר הנצחה, חינוך וקהילה בצורית שבגליל',
    h1: 'מעלות דרור',
    poem: (
      <>
        הָאָדָם אֵינוֹ אֶלָּא קַרְקַע אֶרֶץ קְטַנָּה,
        <br />
        הָאָדָם אֵינוֹ אֶלָּא תַּבְנִית נוֹף־מוֹלַדְתּוֹ…
      </>
    ),
    poet: 'שאול טשרניחובסקי',
    intro: [
      'כבשירו של טשרניחובסקי דרור אלטון היה ונשאר תמצית מזוקקת של נוף מולדתו – הפיזי, האנושי והמנטלי.',
      'לוחם עז נפש; מסור למדינתו, למשפחתו ולחבריו; נאה דורש והנאה מקיים. מהלך בגדולות וצנוע בהליכותיו. נפילתו בקרב בשביעי באוקטובר משקפת את נתיבות חייו: אומץ לב, דבקות במשימה, מסירות אין קץ ונכונות להקרבה.',
      'דרור נפל חלל אבל החלל גדוש בעולם ומלואו שהשאיר אחריו. חייו נצבעו במשיכות מכחול מרהיבות בשלל גוונים ועומקים. היעדרו הפיזי אינו עוקר את נוכחותו מחיי הנשארים. הוא מותיר אחריו מצבור נושם ופועם של חלומות ותקוות, תכניות, הורים, אחים, אישה וילד. השירים שהאזין להם מזדמזמים באוזני אהוביו. השבילים שהילך בהם, בטיולים משפחתיים ובמסעות צבאיים מפרכים, כבושים באדמה וחקוקים בזיכרון. אוהביו ומוקיריו מאמצים ללבבותיהם את הערכים הנאצלים בהם דגל ושואפים ללכת בדרכיו.',
      'האתר שבכוונתנו להקים לזכרו ישקף את אישיותו רבת הפנים ויתמזג עם השטח המסולע בלי לפצוע את הנוף הבראשיתי.',
      'לפיכך, השטח שבחרנו להנצחת דרור הוא שלוחה סלעית בצורית, היישוב שבו דרור גדל ושאת נופיו וריחותיו שאף לקרבו.',
      'האתר ישתרע על השלוחה וישתלב במִתְאַר הטופוגרפי של המקום. הוא יהווה צומת שבילי מטיילים ורוכבים ויורכב מכמה מפלסים וחצרות שבכל אחד מהם בולט נושא או ערך הקרוב לדרור. הכוונה היא להקים אתר שיהווה מוקד לפעילות חברתית וקהילתית שוקקת של מטיילים, חיילים, תלמידי תיכון ומכינות קדם צבאיות שֶׁיֵּחָשְׂפוּ לשורה של חוויות עוצמתיות, יהדהדו את אישיותו רבת הפנים ויחזקו את הקשר של המבקרים עם הערכים שהנחו את דרור בחייו – מעלות, שהדבקות בהן יהפכו את החברה הישראלית לטובה ויפה יותר.',
    ],
    holdH2: 'מה יהיה באתר',
    hold: [
      ['צומת שבילים', 'נקודת מפגש לשבילי מטיילים ורוכבי אופניים בגליל.'],
      ['מפלסים וחצרות של ערכים', 'בכל חצר בולט נושא או ערך שהיה קרוב לדרור.'],
      ['מוקד לחינוך ולקהילה', 'לחיילים, לתלמידי תיכון, למכינות קדם־צבאיות ולמשפחות.'],
    ],
    renderingTitle: 'הדמיית מעלות דרור',
    renderingCaption: 'הדמיית ״מעלות דרור״',
    filmAlt: 'צורית והשלוחה מהאוויר',
    filmH2: 'צפו בסרט: מעלות דרור',
    filmText: 'כליל, ההורים, חברים ולוחמים מספרים על דרור – ועל המקום שאנחנו בונים לזכרו. 3:52 דקות.',
    filmLink: '(ביוטיוב)',
    updatesH2: 'מהחזון לשטח',
    raised: (sum: string, pct: number) => `נאסף: ${sum} (${pct}%)`,
    goal: (sum: string) => `יעד: ${sum}`,
    timeline: [
      ['יולי 2026', 'חצינו את קו ה־20% מהיעד, בזכות תרומות מהארץ ומארה״ב בקמפיין ״ישראל תורמת״.'],
      ['אוגוסט 2026', 'יריד צעצועים בצורית: קהילת ההר מצורית וגילון גייסה כ־4,000 ₪.'],
      ['אוקטובר 2026', 'תחילת עבודות התשתית: ניקוי שטח, פריצת דרכים, פינוי אבנים וסלעים וסלילת שבילים. הוזמן חיבור חשמל, הותקנו מונה וקו מים ונקבע מיקום למחסן.'],
    ],
    next: ['הבא בתור', 'בינוי, נטיעות, ספסלים ומיזמי הנצחה.'],
    diggerAlt: 'מחפר עובד בשלוחה, אוקטובר 2026',
    signAlt: 'השלט ׳כאן מוקם אתר מעלות דרור׳',
    budgetH2: 'לאן הולכת התרומה שלכם',
    budgetNote: (total: string) => `פירוט התקציב, באלפי ₪, סך הכל ${total}, הוצאות שכר: 0`,
    budget: [
      'עלויות בינוי',
      'עלויות מתכננים',
      'הכנת האתר לבינוי',
      'רכישות לתכסית (עצים, ספסלים)',
      'מיזמי הנצחה (ספורט, חולצות, בתי ספר)',
      'חיבור חשמל',
      'חיבור מים',
      'סליקה והוצאות כלליות',
    ],
    unit: 'אלף ₪',
    portfolio: 'תיק התורם (PDF)',
    directionsH2: 'הוראות הגעה',
    directionsText: 'השלוחה ביישוב צורית, הגליל המערבי',
    waze: 'ניווט עם Waze',
    gmaps: 'ניווט עם Google Maps',
  },
  en: {
    heroAlt: 'A rocky ridge with a stone bench and table, overlooking the valley',
    kicker: 'A memorial, education and community site in Tzurit, Galilee',
    h1: 'Ma’alot Dror',
    poem: (
      <>
        “Man is but a small plot of earth,
        <br />
        Man is but the form of his homeland’s landscape…”
      </>
    ),
    poet: 'Shaul Tchernichovsky',
    intro: [
      'Like Tchernichovsky’s poem, Dror Altun was and remains a distilled essence of his homeland’s landscape – physical, human and spiritual.',
      'A fierce-spirited warrior; devoted to his country, his family and his friends; a man whose actions spoke louder than words; walking in greatness yet humble in his ways. His fall in battle on October 7th reflects the paths of his life: courage, adherence to mission, endless devotion and readiness for sacrifice.',
      'Dror has fallen, but the void he left is filled with the vast world he left behind. His life was painted with spectacular brushstrokes in a variety of colors and layers upon layers. His physical absence does not uproot his presence from the lives of those who remain. He leaves behind a breathing and pulsating collection of dreams, hopes, plans, parents, siblings, a wife, and a child. The songs he listened to still echo in the ears of his loved ones; the paths he walked, on family trips and grueling military journeys, are imprinted in the earth and etched in memory. Those who love and admire him embrace the noble values he championed and aspire to follow in his footsteps.',
      'The site we intend to establish in his memory, to be called “Ma’alot Dror,” should reflect his multifaceted personality and blend in with the rocky terrain without harming the pristine landscape.',
      'Therefore, the area we chose to commemorate Dror is a rocky ridge in Tzurit, where Dror grew up, among the landscapes and scents he held dear.',
      'The site will extend across the ridge and integrate with the topographic contours. It will serve as a junction of hiking and cycling trails and will be organized into several layers, levels and courtyards, each dedicated to a topic or value close to Dror’s heart. The intention is to establish a site that will be a center for vibrant social and community activity for travelers, families, soldiers, high school students, and pre-military academy participants who will experience powerful moments that resonate with his multifaceted personality and strengthen visitors’ connection with the values that guided Dror in his life – virtues that, if followed, will make Israeli society ever better.',
    ],
    holdH2: 'What the site will hold',
    hold: [
      ['A trail junction', 'A meeting point for hiking and cycling trails in the Galilee.'],
      ['Levels and courtyards of values', 'Each courtyard highlights a theme or value close to Dror’s heart.'],
      ['A hub for education and community', 'For soldiers, high-school students, pre-military academies and families.'],
    ],
    renderingTitle: 'Ma’alot Dror rendering',
    renderingCaption: 'Rendering of “Ma’alot Dror”',
    filmAlt: 'Tzurit and the ridge from the air',
    filmH2: 'Watch the film: Ma’alot Dror',
    filmText: 'Clil, his parents, friends and fellow fighters talk about Dror – and the place we are building in his memory. 3:52 minutes.',
    filmLink: '(on YouTube)',
    updatesH2: 'From vision to ground',
    raised: (sum: string, pct: number) => `Raised: ${sum} (${pct}%)`,
    goal: (sum: string) => `Goal: ${sum}`,
    timeline: [
      ['July 2026', 'We crossed 20% of the goal, thanks to donations from Israel and the US through the “Israel Gives” campaign.'],
      ['August 2026', 'A toy fair in Tzurit: the Tzurit and Gilon community raised about ₪4,000.'],
      ['October 2026', 'Infrastructure works began: clearing, opening roads, removing stones and rocks, paving trails. Electricity was ordered, a meter and water line installed, and a location set for storage.'],
    ],
    next: ['Coming next', 'Construction, planting, benches and memorial projects.'],
    diggerAlt: 'Excavator working on the ridge, October 2026',
    signAlt: 'The sign: “Ma’alot Dror is being built here”',
    budgetH2: 'Where your donation goes',
    budgetNote: (total: string) => `Budget breakdown, in thousands of ₪, total ${total}, salaries: 0`,
    budget: [
      'Construction',
      'Planners',
      'Site preparation',
      'Landscaping (trees, benches)',
      'Memorial projects (sports, shirts, schools)',
      'Electricity connection',
      'Water connection',
      'Processing and general',
    ],
    unit: 'thousand ₪',
    portfolio: 'Donor portfolio (PDF)',
    directionsH2: 'Directions',
    directionsText: 'The ridge in Tzurit, Western Galilee',
    waze: 'Navigate with Waze',
    gmaps: 'Navigate with Google Maps',
  },
} satisfies Record<Lang, unknown>

export default async function MemorialSite({ lang }: { lang: Lang }) {
  const tx = T[lang]
  const fund = await getFundraising()
  const max = Math.max(...BUDGET)
  const total = BUDGET.reduce((a, b) => a + b, 0) * 1000

  return (
    <>
      {/* Hero */}
      <section className={styles.hero} aria-labelledby="ms-title" data-hero>
        <Image className="hero-bg" src={HERO} alt={tx.heroAlt} fill priority sizes="100vw" />
        <div className={styles.heroShade} aria-hidden />
        <div className={styles.heroInner}>
          <div className="container hero-text">
            <p className={styles.kicker}>{tx.kicker}</p>
            <h1 id="ms-title" className={styles.h1}>
              {tx.h1}
            </h1>
          </div>
        </div>
      </section>

      {/* Vision + what the site will hold */}
      <section id="vision" className={styles.pad}>
        <div className="container split">
          <div>
            <blockquote className={styles.poem}>
              {tx.poem}
              <cite className={styles.poet}>{tx.poet}</cite>
            </blockquote>
            {tx.intro.map((p, i) => (
              <p key={i} className={styles.lead}>
                {p}
              </p>
            ))}
          </div>
          <div className={styles.hold}>
            <h2 className={styles.h2sm}>{tx.holdH2}</h2>
            <ul className={styles.cards}>
              {tx.hold.map(([title, text]) => (
                <li key={title} className={styles.card}>
                  <b>{title}</b>
                  <br />
                  {text}
                </li>
              ))}
            </ul>
            <figure className={styles.figure}>
              <div className={styles.video}>
                <iframe
                  src={RENDERING}
                  title={tx.renderingTitle}
                  loading="lazy"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
              <figcaption>{tx.renderingCaption}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Film banner */}
      <section id="film" className={styles.padBottom}>
        <a className={`container ${styles.film}`} href={LINKS.youtubeFilm}>
          <Image src={HERO} alt={tx.filmAlt} fill sizes="(max-width: 1240px) 100vw, 1240px" />
          <span className={styles.filmShade} aria-hidden />
          <span className={styles.filmBody}>
            <span className={styles.filmInner}>
              <span className={styles.play}>
                <PlayIcon size={34} />
              </span>
              <h2 className={styles.filmTitle}>{tx.filmH2}</h2>
              <span className={styles.filmText}>
                {tx.filmText} <span className="visually-hidden">{tx.filmLink}</span>
              </span>
            </span>
          </span>
        </a>
      </section>

      {/* Progress */}
      <section id="updates" className={styles.padBottom}>
        <div className={`container topo ${styles.panel}`}>
          <div className="split">
            <div>
              <h2 className={`h2 ${styles.light}`}>{tx.updatesH2}</h2>
              <p className={styles.figures}>
                <span>{tx.raised(formatShekels(fund.raised, lang), fund.percent)}</span>
                <span>{tx.goal(formatShekels(fund.goal, lang))}</span>
              </p>
              <FundraisingBars data={fund} lang={lang} />
              <ol className={styles.timeline}>
                {tx.timeline.map(([when, what]) => (
                  <li key={when}>
                    <span className={styles.dot} aria-hidden />
                    <b className={styles.when}>{when}</b>
                    <br />
                    {what}
                  </li>
                ))}
                <li>
                  <span className={`${styles.dot} ${styles.dotNext}`} aria-hidden />
                  <b>{tx.next[0]}</b>
                  <br />
                  {tx.next[1]}
                </li>
              </ol>
            </div>
            <div className={styles.photos}>
              <Image className={styles.wide} src={DIGGER} alt={tx.diggerAlt} width={1600} height={900} sizes="(max-width: 820px) 100vw, 560px" />
              <Image className={styles.tall} src={SIGN} alt={tx.signAlt} width={720} height={1600} sizes="(max-width: 820px) 50vw, 280px" />
              <Image className={styles.tall} src={HERO} alt={tx.filmAlt} width={1020} height={515} sizes="(max-width: 820px) 50vw, 280px" />
            </div>
          </div>
        </div>
      </section>

      {/* Budget */}
      <section id="budget" className={styles.padBottom}>
        <div className="container">
          <h2 className="h2">{tx.budgetH2}</h2>
          <p className={styles.note}>{tx.budgetNote(formatShekels(total, lang))}</p>
          <ul className={styles.budget}>
            {BUDGET.map((v, i) => (
              <li key={i} className={styles.row}>
                <span className={styles.label}>{tx.budget[i]}</span>
                <span className={styles.track} aria-hidden>
                  <span className={styles.bar} style={{ '--w': `${(v / max) * 100}%` } as React.CSSProperties} />
                </span>
                <span className={styles.value}>
                  {v}
                  <span className="visually-hidden"> {tx.unit}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className={styles.actions}>
            <DonateLinks lang={lang} />
            <a className={styles.pdf} href={encodeURI(PORTFOLIO_PDF[lang])}>
              <Image src={PORTFOLIO_THUMB} alt="" width={64} height={42} />
              {tx.portfolio}
            </a>
          </div>
        </div>
      </section>

      {/* Directions */}
      <Faq lang={lang} />

      <section id="directions" className={styles.directions}>
        <div className={`container ${styles.dirInner}`}>
          <div>
            <h2 className={styles.h2sm}>{tx.directionsH2}</h2>
            <address className={styles.place}>{tx.directionsText}</address>
          </div>
          <div className={styles.navLinks}>
            {NAV.map((n) => (
              <a key={n.key} className={styles.navBtn} href={n.url}>
                <span className={styles.navIcon}>
                  {n.key === 'waze' ? <NavArrowIcon /> : <PinIcon />}
                </span>
                {tx[n.key]}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
