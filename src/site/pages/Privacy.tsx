import Link from 'next/link'

import type { Lang } from '../../fields/shared'
import styles from '../components/LegalPage.module.css'
import { href } from '../i18n'
import { encodePath } from '../urls'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "מדיניות פרטיות", description: "מדיניות הפרטיות של אתר עמותת ״בדרכי״ ע״ש דרור אלטון: אילו נתונים נאספים, כיצד נעשה בהם שימוש וכיצד ניתן לפנות אלינו." },
  en: { title: "Privacy policy", description: "The privacy policy of the BeDarki Foundation website: what data is collected, how it is used and how to contact us." },
}

const EMAIL = 'itzik@dror-altun.co.il'

/** The policy (Hebrew only, also on the English page). Text copied verbatim from the original – legal wording, do not edit. */
function Policy() {
  return (
    <>
      <section id="intro">
        <h2>מבוא</h2>
        <p>
          אנו מכבדים את פרטיות המשתמשים באתר זה ופועלים בהתאם להוראות חוק הגנת הפרטיות, התשמ&quot;א-1981 (כולל תיקון 13), ולשאר הוראות הדין הרלוונטיות. מטרת הצהרה זו היא להסביר אילו נתונים נאספים, כיצד נעשה בהם שימוש,
          וכיצד נשמרות זכויותיך.
        </p>
      </section>

      <section id="controller">
        <h2>פרטי העסק / בקר המידע</h2>
        <ul>
          <li>
            <strong>בקר המידע:</strong> עמותת &quot;בדרכי ע&quot;ש דרור אלטון&quot;
          </li>
          <li>
            <strong>מס&apos; רישום:</strong> 58080036
          </li>
          <li>
            <strong>כתובת רשומה:</strong> רחוב דובדבן 6 צורית 2010400
          </li>
          <li>
            <strong>דוא&quot;ל לפניות פרטיות:</strong> <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </li>
          <li>
            <strong>טלפון: </strong>
            <a href="tel:+972584987243" dir="ltr">
              0584987243
            </a>
          </li>
          <li>
            <strong>כתובת האתר: </strong>
            <a href="https://dror-altun.co.il">https://dror-altun.co.il</a>
          </li>
        </ul>
      </section>

      <section id="collection">
        <h2>1. איסוף מידע</h2>
        <ul>
          <li>בעת השימוש באתר ובשירותי העמותה נאסף מידע במספר דרכים:</li>
        </ul>
        <ol>
          <li>
            <strong>מידע שמסרת ישירות</strong>:
            <ol>
              <li>פרטי זיהוי בסיסיים: שם מלא, טלפון, כתובת דוא&quot;ל, כתובת למשלוח.</li>
              <li>פרטי חשבונית ותשלום (למעט פרטי אשראי מלאים – אשר מועברים ישירות לספקי הסליקה).</li>
            </ol>
          </li>
          <li>
            <strong>מידע שנאסף אוטומטית</strong>:
            <ol>
              <li>כתובת IP, דפדפן ומערכת הפעלה (User Agent), תאריך ושעת השימוש, קוקיות, ונתוני שימוש באתר.</li>
            </ol>
          </li>
        </ol>
      </section>

      <section id="purposes">
        <h2>2. מטרות השימוש במידע</h2>
        <ul>
          <li>המידע נאסף ומשמש לצרכים הבאים:</li>
        </ul>
        <ol>
          <li>ניהול קשר עם הלקוחות ומתן שירות.</li>
          <li>ניתוח מגמות ושיפור השירות באמצעות כלים אנליטיים ובינה מלאכותית.</li>
          <li>שמירה על אבטחת מידע ומניעת שימוש לרעה.</li>
          <li>עמידה בהוראות הדין ובדרישות רגולטוריות (למשל: דיווחים לרשויות).</li>
        </ol>
      </section>

      <section id="sensitive">
        <h2>3. מידע רגיש</h2>
        <ul>
          <li>במסגרת השימוש באתר לא נאסף מידע רגיש.</li>
        </ul>
      </section>

      <section id="storage">
        <h2>4. שמירת המידע</h2>
        <ul>
          <li>המידע נשמר במערכות ממוחשבות מאובטחות, לרבות שרתי ענן (כגון Google, Microsoft, uPress או ספקים מקבילים).</li>
          <li>ייתכן שהמידע ישמר מחוץ לישראל; במקרים אלו אנו מבטיחים כי ההעברה נעשית בהתאם להוראות הדין.</li>
          <li>המידע יישמר רק למשך הזמן הדרוש למימוש המטרות לעיל, ולאחר מכן יימחק או יהפוך לבלתי מזהה.</li>
          <li>המידע ימחק לבקשת הלקוח.</li>
        </ul>
      </section>

      <section id="third-parties">
        <h2>5. העברת מידע לצדדים שלישיים</h2>
        <p>אנו עשויים להעביר מידע לצדדים שלישיים במקרים הבאים בלבד:</p>
        <ul>
          <li>לצורך תרומות – באמצעות IsraelGives/Grow. פרטי התשלום מטופלים ישירות על-ידי ספקים אלו בהתאם למדיניות הפרטיות שלהם, ואינם נשמרים אצלנו.</li>
          <li>לצורך ניהול ותחזוקת האתר – לספקי אחסון, שירותי גיבוי ותמיכה טכנית.</li>
          <li>לצורך ניתוח ושיפור השירות – Google Analytics.</li>
          <li>על פי דרישת רשויות מוסמכות בהתאם לדין.</li>
        </ul>
        <p>בכל מקרה, אנו נעביר את המידע רק ככל שהדבר נחוץ ונדרוש מהצדדים השלישיים התחייבות לשמירה על אבטחת המידע ועמידה בדרישות החוק.</p>
      </section>

      <section id="ai">
        <h2>6. שימוש בבינה מלאכותית (AI)</h2>
        <p>במקרים מסוימים אנו עושים שימוש בכלי בינה מלאכותית לניתוח נתונים (למשל לצורך ניתוח מגמות כלכליות או הפקת תובנות עסקיות).</p>
        <ul>
          <li>מידע אישי מזהה אינו מוזן לכלים אלה ככל שאינו נדרש.</li>
          <li>השימוש ב־AI נועד לשיפור השירות בלבד, ולא לשימושים חיצוניים.</li>
        </ul>
      </section>

      <section id="rights">
        <h2>7. זכויותיך</h2>
        <p>
          בהתאם לחוק, הנך זכאי לעיין במידע שנאסף אודותיך, לבקש את תיקונו אם נמצא שאינו נכון, ולבקש את מחיקתו. לביצוע זכויותיך ניתן לפנות אלינו בכתובת הדוא״ל:{' '}
          <a href={`mailto:${EMAIL}`}>
            <strong>{EMAIL}</strong>
          </a>
        </p>
      </section>

      <section id="security">
        <h2>8. אבטחת מידע</h2>
        <p>אנו מיישמים אמצעים טכנולוגיים וארגוניים סבירים להגנה על המידע:</p>
        <ul>
          <li>הצפנת נתונים רגישים.</li>
          <li>בקרת גישה והרשאות לפי תפקיד.</li>
          <li>אימות דו־שלבי במערכות ניהול.</li>
          <li>גיבויים סדירים והפרדת סביבות עבודה.</li>
          <li>שימוש בפרוטוקול SSL להצפנת המידע המועבר בין המשתמש לאתר.</li>
        </ul>
        <p>יחד עם זאת, אין אפשרות להבטיח חסינות מוחלטת מפני חדירות או שימוש לרעה.</p>
      </section>

      <section id="updates">
        <h2>9. עדכונים בהצהרה זו</h2>
        <p>אנו שומרים לעצמנו את הזכות לעדכן הצהרת פרטיות זו מעת לעת. הנוסח המעודכן יפורסם באתר ויכנס לתוקף במועד פרסומו.</p>
      </section>
    </>
  )
}

export default function Privacy({ lang }: { lang: Lang }) {
  return (
    <>
      <section className={styles.intro} aria-labelledby="privacy-title">
        <div className={styles.introInner}>
          <h1 id="privacy-title" className={styles.h1}>
            {lang === 'he' ? 'מדיניות פרטיות' : 'Privacy Policy'}
          </h1>
          <p className={styles.year}>2025</p>
          {lang === 'en' ? (
            <p className={styles.note}>
              Our privacy policy is published in Hebrew. For any question about privacy, please contact us through the{' '}
              <Link href={encodePath(`${href('foundation', lang)}#contact`)}>Foundation &amp; Contact page</Link>.
            </p>
          ) : null}
        </div>
      </section>
      <div className={styles.body}>
        {lang === 'he' ? (
          <div className={styles.legal}>
            <Policy />
          </div>
        ) : (
          <div className={styles.legal} lang="he" dir="rtl">
            <Policy />
          </div>
        )}
      </div>
    </>
  )
}
