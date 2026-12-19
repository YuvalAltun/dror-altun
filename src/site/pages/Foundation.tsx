import type React from 'react'

import type { Lang } from '../../fields/shared'
import { DonateLinks } from '../components/Header'
import { FacebookIcon, InstagramIcon, MailIcon, WhatsAppIcon } from '../components/Icons'
import { LINKS, t } from '../i18n'
import { encodePath } from '../urls'
import styles from './Foundation.module.css'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "עמותת ״בדרכי״ ע״ש דרור אלטון – אודות וצור קשר", description: "עמותת ״בדרכי״ הוקמה להנצחת לוחם הימ״מ רס״מ דרור אלטון ז״ל ולהנחלת ערכיו – אומץ, מסירות ונתינה. מטרות העמותה, פעילותה ודרכי יצירת קשר." },
  en: { title: "The BeDarki Foundation in memory of Dror Altun – about & contact", description: "The BeDarki Foundation commemorates Yamam fighter SFC Dror Altun and passes on his values – courage, dedication and giving. Its goals, activities and how to get in touch." },
}

const PHONE = '058-4987243'
const PHONE_TEL = 'tel:+972584987243'

const T = {
  he: {
    kicker: 'אודות העמותה',
    intro: 'העמותה הוקמה כדי להנציח את זכרו ופועלו של לוחם הימ״מ רס״מ דרור אלטון ז״ל, שפעל מתוך ערכים של אומץ, מסירות ונתינה בלתי מתפשרים.',
    goalsH2: 'מטרות העמותה',
    goals: [
      'להנציח את מורשתו ופועלו של דרור באתר הנצחה ייחודי ומכבד – ״מעלות דרור״.',
      'לקיים פעילויות חינוך והדרכות לבני נוער, למבוגרים ולאנשי כוחות הביטחון.',
      'לארגן כנסים, מפגשים ואירועים קהילתיים, ספורטיביים וחברתיים בהשראת דרור.',
      'לגייס משאבים להקמה ולתחזוקה של אתר ההנצחה והפעילויות סביבו.',
    ],
    people: [
      ['ועד העמותה', 'עומרי צור – יו״ר, אבי אלטון, דליה בוחניק, רמי דנוש'],
      ['מורשי חתימה', 'דליה בוחניק, עומרי צור, רמי דנוש'],
      ['ועדת ביקורת', 'איריס קובי, תמר ראפ'],
      ['ליווי מקצועי', 'רואה חשבון: עופר כרם, ליווי משפטי: עו״ד רודי פאולסברג'],
    ],
    contactH2: 'צור קשר',
    contactLead: 'רוצים להתנדב, לארגן פעילות לזכר דרור, לתרום או פשוט לספר משהו? אנחנו כאן.',
    phone: 'טלפון',
    email: 'אימייל',
    instagramSub: 'עקבו אחרינו',
    facebookSub: 'הדף של העמותה',
    post: 'דואר',
    pdf: 'תיק התורם (PDF)',
    pdfHref: '/images/2026/05/תיק-תורם-מעלות-דרור-בעברית-עם-אמדן.pdf',
  },
  en: {
    kicker: 'About the Foundation',
    intro: 'The foundation was established to commemorate the life and work of Yamam fighter Advanced Staff Sergeant Major Dror Altun, of blessed memory, who followed the values of courage, devotion and uncompromising giving.',
    goalsH2: 'Foundation goals',
    goals: [
      'To commemorate Dror’s legacy through a unique and respectful memorial site – “Ma’alot Dror.”',
      'To run educational activities and guidance for youth, adults and security personnel.',
      'To organize conferences, meetings and community, sports and social events inspired by Dror.',
      'To raise resources to build and maintain the memorial site and its activities.',
    ],
    people: [
      ['Board members', 'Omri Tzur – Chairman, Avi Altun, Dalia Buchnik, Rami Danosh'],
      ['Authorized signatories', 'Dalia Buchnik, Omri Tzur, Rami Danosh'],
      ['Audit committee', 'Iris Kobi, Tamar Rap'],
      ['Professional support', 'Accountant: Ofer Kerem, Legal: Adv. Rudi Paulsberg'],
    ],
    contactH2: 'Contact',
    contactLead: 'Want to volunteer, organize an activity in Dror’s memory, donate, or simply share something? We’re here.',
    phone: 'Phone',
    email: 'Email',
    instagramSub: 'Follow us',
    facebookSub: 'The foundation’s page',
    post: 'Mail',
    pdf: 'Donor portfolio (PDF)',
    pdfHref: '/images/2026/06/Maalot-Dror-Donor-Portfolio.pdf',
  },
} satisfies Record<Lang, unknown>

const PhoneIcon = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden focusable={false}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
)

const PinIcon = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden focusable={false}>
    <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
)

function Item({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <>
      {icon}
      <span>
        <b>{label}</b>
        {children}
      </span>
    </>
  )
}

export default function Foundation({ lang }: { lang: Lang }) {
  const tx = T[lang]
  return (
    <>
      <section id="about" className={styles.about}>
        <div className="container split top">
          <div>
            <p className={styles.kicker}>{tx.kicker}</p>
            <h1 className={`blaze ${styles.h1}`}>{t('orgName', lang)}</h1>
            <p className={styles.intro}>{tx.intro}</p>
            <h2 className={styles.h2}>{tx.goalsH2}</h2>
            <ol className={styles.goals}>
              {tx.goals.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ol>
          </div>
          <dl className={styles.people}>
            {tx.people.map(([role, names]) => (
              <div key={role}>
                <dt>{role}</dt>
                <dd>{names}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" className={`topo ${styles.contact}`}>
        <div className="container">
          <h2 className={styles.contactH2}>{tx.contactH2}</h2>
          <p className={styles.contactLead}>{tx.contactLead}</p>
          <address className={styles.grid}>
            <a className={styles.card} href={LINKS.whatsapp}>
              <Item icon={<WhatsAppIcon size={30} />} label={t('whatsapp', lang)}>
                <span dir="ltr">{PHONE}</span>
              </Item>
            </a>
            <a className={styles.card} href={PHONE_TEL}>
              <Item icon={<PhoneIcon />} label={tx.phone}>
                <span dir="ltr">{PHONE}</span>
              </Item>
            </a>
            <a className={styles.card} href={`mailto:${LINKS.email}`}>
              <Item icon={<MailIcon size={30} />} label={tx.email}>
                {LINKS.email}
              </Item>
            </a>
            <a className={styles.card} href={LINKS.instagram}>
              <Item icon={<InstagramIcon size={30} />} label={t('instagram', lang)}>
                {tx.instagramSub}
              </Item>
            </a>
            <a className={styles.card} href={LINKS.facebook}>
              <Item icon={<FacebookIcon size={30} />} label={t('facebook', lang)}>
                {tx.facebookSub}
              </Item>
            </a>
            <div className={`${styles.card} ${styles.post}`}>
              <Item icon={<PinIcon />} label={tx.post}>
                {t('address', lang)}
              </Item>
            </div>
          </address>
          <div className={styles.actions}>
            <DonateLinks lang={lang} />
            <a className="btn btn-ghost-light" href={encodePath(tx.pdfHref)} type="application/pdf">
              {tx.pdf}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
