import Image from 'next/image'
import { Faq } from '../components/Faq'
import Link from 'next/link'
import type React from 'react'

import type { Lang } from '../../fields/shared'
import { getFundraising } from '../data'
import { formatShekels, href, LINKS, LOGO, t } from '../i18n'
import { encodePath } from '../urls'
import styles from './Donate.module.css'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "תרומה למעלות דרור – ״אני בא, אחי״", description: "עזרו לנו להקים את ״מעלות דרור״, אתר ההנצחה של לוחם הימ״מ דרור אלטון ז״ל בצורית. תרומה מהירה או תרומה עם אפשרות לזיכוי מס." },
  en: { title: "Donate to Ma’alot Dror – “I’m coming, brother”", description: "Help us build Ma’alot Dror, the memorial site for Yamam fighter Dror Altun in Tzurit, Galilee. Give quickly, or donate with a tax-receipt option." },
}

/** Standalone landing page: no site header/footer, its own top bar and closing section. */
export const bare = true

const HERO = '/images/2025/05/דרור-יחידה.jpeg'
const SITE_IMG = '/images/2026/11/WhatsApp-Image-2026-11-29-at-19.31.57.jpeg'

const T = {
  he: {
    logoLabel: 'לאתר בדרכי',
    otherLang: 'EN',
    fullSite: 'לאתר המלא',
    heroAlt: 'דרור אלטון במדי הימ״מ',
    kicker: 'רס״מ דרור אלטון ז״ל · לוחם הימ״מ · 1994–2023',
    h1: '״אני בא, אחי״',
    lead: 'כך דרור ענה תמיד, לכל מי שהיה צריך אותו. ב־7 באוקטובר הוא יצא להגן על כולנו, הציל את חבריו לצוות – ולא חזר אל כליל ואל ארז הקטן.',
    lead2: 'עכשיו תורנו לבוא בשבילו. עזרו לנו להקים את ״מעלות דרור״.',
    quickSub: 'bit · Apple Pay · Google Pay · אשראי · המועדפת עלינו',
    taxSub: 'אשראי · bit · PayPal · קבלה מוכרת לצורכי מס',
    heroRaised: (r: string, g: string) => (
      <>
        <b>{r}</b> כבר נאספו מתוך {g}
      </>
    ),
    whoH2: 'לוחם. אבא. בן.',
    whoLead: 'דרור היה בן 29. ילד של חופש מצורית שבגליל, שגדל להיות האיש שכולם רצו לידם.',
    cards: [
      {
        img: '/images/2025/03/Rectangle-11.png',
        w: 563,
        h: 514,
        alt: 'דרור במדים, לצד דגל ישראל',
        title: 'לוחם',
        text: 'לוחם, חבלן ומפקד בימ״מ. בעשרות מבצעים סיכל פיגועים והציל חיים – ותמיד חזר הביתה עם חיוך.',
      },
      {
        img: '/images/2025/05/IMG-20231020-WA0007.jpg',
        w: 1500,
        h: 2000,
        alt: 'דרור מנגן בגיטרה עם ארז התינוק',
        title: 'אבא',
        text: 'ארז היה תינוק בן חודשים ספורים כשאבא יצא מהבית בבוקר שמחת תורה. הוא יגדל על הסיפורים – ואנחנו רוצים שיהיה לו גם מקום אמיתי לבוא אליו ולפגוש בו את אבא.',
      },
      {
        img: '/images/2025/05/חתונה-המשפחה-scaled.jpg',
        w: 2400,
        h: 1602,
        alt: 'דרור וכליל ביום חתונתם עם המשפחה',
        title: 'בן, אח ובעל',
        text: 'הבן הצעיר של רותי ואבי, אח של עמרי ויובל, ובעלה של כליל – אהבת נעוריו מגיל 14. משפחה שלמה שממשיכה ללכת איתו בלב.',
      },
    ],
    date: '7 באוקטובר 2023 · צומת שער הנגב',
    octH2: 'הוא לא חיכה לקריאה',
    oct: [
      'כשהגיעה הבשורה על המתקפה, דרור היה מהראשונים לצאת דרומה. בעיצומו של הקרב הבחין במטען חבלה שסיכן את הלוחמים שסביבו.',
      'בידיים חשופות, תוך סיכון חייו, הוא נטרל את המטען – והציל את חבריו.',
      'באותו קרב דרור נפל. הוא נתן הכול, עד הסוף.',
    ],
    quote: '״אמא, אני אדם מאושר. יש לי אשה וילד שאני אוהב, משפחה נהדרת, חברים טובים, אני משרת ביחידה שאני אוהב… טוב לי.״',
    cite: 'דרור לאמו רותי, יומיים לפני 7 באוקטובר',
    siteAlt: 'הדמיית אתר מעלות דרור על השלוחה בצורית',
    siteH2: 'מעלות דרור',
    site1: 'על שלוחה סלעית בצורית, מול נוף הגליל שאהב, אנחנו מקימים אתר הנצחה, חינוך וקהילה: שבילים, מפלסים, קיר טיפוס, פינות ישיבה וחצרות – ובכל אחת מהן ערך שהיה קרוב לליבו.',
    site2b: 'העבודות בשטח כבר התחילו.',
    site2: ' כל שקל הופך לאבן, לעץ ולספסל במקום שבו ילדים, חיילים ומטיילים יפגשו את דרור.',
    raisedSoFar: 'נאסף עד כה',
    of: 'מתוך',
    pct: 'מהיעד. עוד קצת, ביחד.',
    giveH2: 'בואו נבנה את זה יחד',
    giveLead: 'כל תרומה הופכת למתקן, לספסל ולשביל. התרומה לוקחת דקה.',
    quickTag: 'המועדפת עלינו',
    quickPay: 'bit · כרטיס אשראי · Google Pay · Apple Pay',
    quickText: 'בכמה שניות, בלי הרשמה, דרך מערכת התשלומים Grow. ללא קבלה לצורכי מס – וזו הדרך המועדפת עלינו.',
    taxTag: 'עם קבלה מוכרת',
    taxPay: 'כרטיס אשראי · bit · PayPal · דרך קרן IsraelGives',
    taxText: 'תרומה מאובטחת עם קבלה מוכרת לצורכי מס. לוקח כדקה.',
    more: 'העברה בנקאית, תרומה גדולה או הנצחה באתר? נשמח לדבר:',
    whatsapp: 'וואטסאפ 058-4987243',
    endH2: 'דרור תמיד בא.',
    endP: 'עכשיו אנחנו באים בשבילו. תודה שאתם איתנו.',
    or: 'או: ',
    org: 'עמותת ״בדרכי״ ע״ש דרור אלטון',
    privacy: 'מדיניות פרטיות',
  },
  en: {
    logoLabel: 'Bedarki website',
    otherLang: 'עברית',
    fullSite: 'Full website',
    heroAlt: 'Dror Altun in his Yamam uniform',
    kicker: 'Adv. Staff Sgt. Maj. Dror Altun, of blessed memory · Yamam fighter · 1994–2023',
    h1: '“I’m coming, brother”',
    lead: 'That was always Dror’s answer to anyone who needed him. On October 7 he went out to protect us all, saved his teammates – and never came home to Clil and baby Erez.',
    lead2: 'Now it’s our turn to come for him. Help us build Ma’alot Dror.',
    quickSub: 'bit · Apple Pay · Google Pay · card · our preferred option',
    taxSub: 'Card · bit · PayPal · tax-recognized receipt',
    heroRaised: (r: string, g: string) => (
      <>
        <b>{r}</b> raised so far, out of {g}
      </>
    ),
    whoH2: 'Fighter. Father. Son.',
    whoLead: 'Dror was 29. A free-spirited boy from Tzurit in the Galilee, who grew into the man everyone wanted by their side.',
    cards: [
      {
        img: '/images/2025/03/Rectangle-11.png',
        w: 563,
        h: 514,
        alt: 'Dror in uniform beside the Israeli flag',
        title: 'Fighter',
        text: 'A fighter, bomb technician and commander in the Yamam, Israel’s counter-terror unit. In dozens of operations he foiled attacks and saved lives – and always came home smiling.',
      },
      {
        img: '/images/2025/05/IMG-20231020-WA0007.jpg',
        w: 1500,
        h: 2000,
        alt: 'Dror playing guitar with baby Erez',
        title: 'Father',
        text: 'Erez was only a few months old when his dad left home on the morning of Simchat Torah. He will grow up on the stories – and we want him to also have a real place to come to and meet his dad.',
      },
      {
        img: '/images/2025/05/חתונה-המשפחה-scaled.jpg',
        w: 2400,
        h: 1602,
        alt: 'Dror and Clil on their wedding day with the family',
        title: 'Son, brother, husband',
        text: 'The youngest son of Ruti and Avi, brother of Omri and Yuval, and husband of Clil – his sweetheart since they were 14. A whole family that keeps walking with him in their hearts.',
      },
    ],
    date: 'October 7, 2023 · Sha’ar HaNegev Junction',
    octH2: 'He didn’t wait to be called',
    oct: [
      'When word of the attack came, Dror was among the first to head south. In the middle of the battle he spotted an explosive device that endangered the fighters around him.',
      'With his bare hands, risking his own life, he disarmed it – and saved his teammates.',
      'In that same battle, Dror fell. He gave everything, to the very end.',
    ],
    quote: '“Mom, I’m a happy man. I have a wife and a child I love, a wonderful family, good friends, I serve in a unit I love… life is good.”',
    cite: 'Dror to his mother Ruti, two days before October 7',
    siteAlt: 'Illustration of the planned Ma’alot Dror site on the ridge in Tzurit',
    siteH2: 'Ma’alot Dror',
    site1: 'On a rocky ridge in Tzurit, facing the Galilee landscape he loved, we are building a site of remembrance, education and community: trails, terraces, a climbing wall, seating corners and courtyards – each dedicated to a value close to his heart.',
    site2b: 'Work on the ground has already begun.',
    site2: ' Every shekel becomes a stone, a tree and a bench in a place where children, soldiers and hikers will meet Dror.',
    raisedSoFar: 'Raised so far',
    of: 'of',
    pct: 'of the goal. A little more, together.',
    giveH2: 'Let’s build it together',
    giveLead: 'Every donation becomes a facility, a bench and a trail. Donating takes a minute.',
    quickTag: 'Our preferred option',
    quickPay: 'bit · credit card · Google Pay · Apple Pay',
    quickText: 'A few seconds, no sign-up, via the Grow payment system. No tax receipt – and it’s our preferred way to give.',
    taxTag: 'Tax receipt',
    taxPay: 'Credit card · bit · PayPal · via the IsraelGives Foundation',
    taxText: 'A secure donation with a tax-recognized receipt. Takes about a minute.',
    more: 'Bank transfer, a major gift or a dedication at the site? We’d love to talk:',
    whatsapp: 'WhatsApp +972-58-4987243',
    endH2: 'Dror always came.',
    endP: 'Now we come for him. Thank you for being with us.',
    or: 'or: ',
    org: 'Bedarki Foundation, in memory of Dror Altun',
    privacy: 'Privacy policy',
  },
} satisfies Record<Lang, unknown>

/** External donation link (both open in a new tab, as in the original). */
function Give({ to, lang, className, children }: { to: 'quick' | 'tax'; lang: Lang; className?: string; children: React.ReactNode }) {
  return (
    <a className={className} href={to === 'quick' ? LINKS.donateQuick : LINKS.donateTax[lang]} target="_blank" rel="noopener">
      {children}
    </a>
  )
}

export default async function Donate({ lang }: { lang: Lang }) {
  const tx = T[lang]
  const other: Lang = lang === 'he' ? 'en' : 'he'
  const f = await getFundraising()
  const raised = formatShekels(f.raised, lang)
  const goal = formatShekels(f.goal, lang)
  const bar = { '--pct': `${Math.min(f.percent, 100)}%` } as React.CSSProperties

  return (
    <div className={`${styles.dn}${lang === 'en' ? ` ${styles.en}` : ''}`}>
      <header className={styles.top}>
        <Link href={encodePath(href('home', lang))} aria-label={tx.logoLabel} className={styles.logo}>
          <Image src={LOGO} alt={t('logoAlt', lang)} width={54} height={54} priority />
        </Link>
        <nav aria-label={t('pages', lang)} className={styles.topLinks}>
          <Link href={encodePath(href('donate', other))} lang={other} hrefLang={other}>
            {tx.otherLang}
          </Link>
          <Link href={encodePath(href('home', lang))}>{tx.fullSite}</Link>
        </nav>
      </header>

      <section className={styles.hero} aria-labelledby="dn-h1">
        <div className={styles.heroImg}>
          <Image src={HERO} alt={tx.heroAlt} fill priority sizes="(max-width: 820px) 100vw, 64vw" className="hero-bg" />
        </div>
        <div className={styles.shade} aria-hidden="true" />
        <div className={styles.heroText}>
          <div className={styles.heroIn}>
            <p className={styles.kicker}>{tx.kicker}</p>
            <h1 id="dn-h1">{tx.h1}</h1>
            <p className={styles.lead1}>{tx.lead}</p>
            <p className={styles.lead2}>{tx.lead2}</p>
            <div className={styles.heroBtns}>
              <Give to="quick" lang={lang} className={styles.btn}>
                {t('donateQuick', lang)}
                <small>{tx.quickSub}</small>
              </Give>
              <Give to="tax" lang={lang} className={`${styles.btn} ${styles.outline}`}>
                {t('donateTax', lang)}
                <small>{tx.taxSub}</small>
              </Give>
            </div>
            <div className={styles.heroProg} style={bar}>
              <div className={styles.heroTrack} aria-hidden="true">
                <i />
              </div>
              <p>{tx.heroRaised(raised, goal)}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="dror" className={styles.sec}>
        <div className={styles.wrap}>
          <h2>{tx.whoH2}</h2>
          <p className={styles.lead}>{tx.whoLead}</p>
          <ul className={styles.cards}>
            {tx.cards.map((c) => (
              <li key={c.title} className={styles.card}>
                <Image src={c.img} alt={c.alt} width={c.w} height={c.h} sizes="(max-width: 820px) 100vw, 360px" />
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="october-7" className={`topo ${styles.sec} ${styles.dark}`}>
        <div className={`${styles.wrap} ${styles.two}`}>
          <div>
            <p className={styles.date}>{tx.date}</p>
            <h2>{tx.octH2}</h2>
            {tx.oct.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <figure className={styles.quote}>
            <blockquote>
              <p>{tx.quote}</p>
            </blockquote>
            <figcaption>{tx.cite}</figcaption>
          </figure>
        </div>
      </section>

      <section id="maalot-dror" className={styles.sec}>
        <div className={`${styles.wrap} ${styles.site}`}>
          <Image src={SITE_IMG} alt={tx.siteAlt} width={1600} height={950} sizes="(max-width: 820px) 100vw, 530px" />
          <div>
            <h2>{tx.siteH2}</h2>
            <p>{tx.site1}</p>
            <p>
              <b>{tx.site2b}</b>
              {tx.site2}
            </p>
            <div className={styles.prog} style={bar}>
              <div className={styles.progRow}>
                <span>
                  {tx.raisedSoFar} <b>{raised}</b>
                </span>
                <span>
                  {tx.of} {goal}
                </span>
              </div>
              <div className={styles.track} aria-hidden="true">
                <i />
              </div>
              <small>
                {f.percent}% {tx.pct}
              </small>
            </div>
          </div>
        </div>
      </section>

      <section id="give" className={`${styles.sec} ${styles.give}`}>
        <div className={styles.wrap}>
          <div className={styles.center}>
            <h2>{tx.giveH2}</h2>
            <p className={styles.lead}>{tx.giveLead}</p>
          </div>
          <div className={styles.opts}>
            <div className={`${styles.opt} ${styles.main}`}>
              <span className={styles.tag}>{tx.quickTag}</span>
              <h3>{t('donateQuick', lang)}</h3>
              <p className={styles.pay}>{tx.quickPay}</p>
              <p>{tx.quickText}</p>
              <Give to="quick" lang={lang} className={styles.btn}>
                {t('donateQuick', lang)}
              </Give>
            </div>
            <div className={styles.opt}>
              <span className={styles.tag}>{tx.taxTag}</span>
              <h3>{t('donateTax', lang)}</h3>
              <p className={styles.pay}>{tx.taxPay}</p>
              <p>{tx.taxText}</p>
              <Give to="tax" lang={lang} className={`${styles.btn} ${styles.green}`}>
                {t('donateTax', lang)}
              </Give>
            </div>
          </div>
          <p className={styles.more}>
            {tx.more} <a href={LINKS.whatsapp}>{tx.whatsapp}</a> · <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
          </p>
        </div>
      </section>

      <Faq lang={lang} />

      <section id="thanks" className={`topo ${styles.end}`}>
        <div className={styles.wrap}>
          <h2>{tx.endH2}</h2>
          <p>{tx.endP}</p>
          <Give to="quick" lang={lang} className={styles.btn}>
            {t('donateQuick', lang)}
          </Give>
          <Give to="tax" lang={lang} className={styles.alt}>
            {tx.or}
            {t('donateTax', lang)}
          </Give>
          <footer className={styles.foot}>
            {tx.org} · <Link href={encodePath(href('home', lang))}>dror-altun.co.il</Link> ·{' '}
            <Link href={encodePath(href('privacy', lang))}>{tx.privacy}</Link>
          </footer>
        </div>
      </section>

      <div className={styles.stick}>
        <Give to="quick" lang={lang} className={styles.btn}>
          {t('donateQuick', lang)}
        </Give>
      </div>
    </div>
  )
}
