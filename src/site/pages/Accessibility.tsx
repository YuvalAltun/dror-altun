import type { Lang } from '../../fields/shared'
import styles from '../components/LegalPage.module.css'
import type { PageMeta } from './types'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "הצהרת נגישות", description: "הצהרת הנגישות של אתר עמותת ״בדרכי״ ע״ש דרור אלטון: רמת הנגישות באתר, התאמות שבוצעו ופרטי רכז הנגישות." },
  en: { title: "Accessibility statement", description: "The accessibility statement of the BeDarki Foundation website: accessibility level, adjustments made and how to contact the accessibility coordinator." },
}

// The statement text is copied verbatim from the original pages (legal wording – do not edit).
const PHONE = '058-4987243'
const PHONE_HREF = 'tel:+972584987243'
const EMAIL = 'office@dror-altun.co.il'

function Hebrew() {
  return (
    <>
      <p>
        עמותת &quot;בדרכי&quot;, אחראית על הקמת והפעלת אתר : https://dror-altun.co.il. אנו רואים חשיבות רבה במתן שירות שוויוני לכלל האזרחים ובשיפור השירות הניתן לאזרחים עם מוגבלות.
        <br /> אנו משקיעים משאבים רבים בהנגשת האתר והנכסים הדיגיטליים שלנו על מנת להפוך את שירותי החברה לזמינים יותר עבור אנשים עם מוגבלות.
      </p>
      <p>
        במדינת ישראל כ-20 אחוזים מקרב האוכלוסייה הינם אנשים עם מוגבלות הזקוקים לנגישות דיגיטלית, על מנת לצרוך מידע ושירותים כללים.
        <br />
        הנגשת האתר של עמותת &quot;בדרכי&quot;, נועדה להפוך אותו לזמין, ידידותי ונוח יותר לשימוש עבור אוכלוסיות עם צרכים מיוחדים, הנובעים בין היתר ממוגבלויות מוטוריות שונות,
        <br />
        לקויות קוגניטיביות, קוצר רואי, עיוורון או עיוורון צבעים, לקויות שמיעה וכן אוכלוסייה הנמנית על בני הגיל השלישי.
      </p>
      <p>הנגשת אתר זה בוצעה על ידי חברת הנגשת האתרים &quot;Vee הנגשת אתרים&quot;.</p>

      <section id="level">
        <h2>רמת הנגישות באתר – AA</h2>
        <p>חברת &quot;Vee&quot;, התאימה את נגישות האתר לדפדפנים הנפוצים ולשימוש בטלפון הסלולרי ככל הניתן, והשתמשה בבדיקותיה בקוראי מסך מסוג Jaws ו- NVDA.</p>
        <p>מקפידה על עמידה בדרישות תקנות שוויון זכויות לאנשים עם מוגבלות 5568 התשע&quot;ג 2013 ברמת AA. וכן, מיישמת את המלצות מסמך WCAG2.2 מאת ארגון W3C.</p>
        <p>
          בעברית: <a href="https://www.isoc.org.il/files/w3c-wai/guidelines.html">הנחיות לנגישות תכנים באינטרנט</a>
          <br />
          באנגלית:{' '}
          <a href="http://www.w3.org/TR/WCAG20" lang="en" dir="ltr">
            Web Content Accessibility Guidelines (WCAG) 2.0
          </a>
        </p>
        <p>
          הנגשת האתר בוצעה בהתאם ל
          <a href="https://www.gov.il/he/departments/policies/accessibility_of_applications_in_web_browsers">הנחיות רשות התקשוב להנגשת יישומים בדפדפני אינטרנט</a>.
        </p>
      </section>

      <section id="how">
        <h2>כיצד עוברים למצב נגיש?</h2>
        <p>
          באתר מוצב אייקון נגישות (בד&quot;כ בדפנות האתר). לחיצה על האייקון מאפשרת פתיחת של תפריט הנגישות. לאחר בחירת הפונקציה המתאימה בתפריט יש להמתין לטעינת הדף ולשינוי הרצוי בתצוגה (במידת הצורך).
        </p>
        <p>במידה ומעוניינים לבטל את הפעולה, יש ללחוץ על הפונקציה בתפריט פעם שניה. בכל מצב, ניתן לאפס הגדרות נגישות.</p>
        <p>התוכנה פועלת בדפדפנים הפופולריים: Chrome, Firefox, Safari, Opera בכפוף (תנאי יצרן) הגלישה במצב נגישות מומלצת בדפדפן כרום.</p>
        <p>האתר מספק מבנה סמנטי עבור טכנולוגיות מסייעות ותמיכה בדפוס השימוש המקובל להפעלה עם מקלדת בעזרת מקשי החיצים, Enter ו- Esc ליציאה מתפריטים וחלונות.</p>
        <p>לצורך קבלת חווית גלישה מיטבית עם תוכנת הקראת מסך, אנו ממליצים לשימוש בתוכנת NVDA העדכנית ביותר.</p>
      </section>

      <section id="adjustments">
        <h2>תיקונים והתאמות שבוצעו באתר:</h2>
        <ul>
          <li>התאמה לקורא מסך – התאמת האתר עבור טכנולוגיות מסייעות כגון NVDA , JAWS</li>
          <li>אמצעי הניווט באתר פשוטים וברורים.</li>
          <li>תכני האתר כתובים באופן ברור, מסודר והיררכי.</li>
          <li>האתר מותאם לצפייה בדפדפנים מודרניים.</li>
          <li>התאמת האתר לתצוגה תואמת מגוון מסכים ורזולוציות.</li>
          <li>כל הדפים באתר בעלי מבנה קבוע (1H/2H/3H וכו&apos;).</li>
          <li>לכל התמונות באתר יש הסבר טקסטואלי חלופי (alt).</li>
        </ul>
      </section>

      <section id="features">
        <h2>פונקציונליות תוכנת נגישות:</h2>
        <ul>
          <li>התאמה לקורא מסך – התאמת האתר עבור טכנולוגיות מסייעות כגון NVDA , JAWS</li>
          <li>עצירת הבהובים – עצירת אלמנטים נעים וחסימת אנימציות</li>
          <li>דילוג ישיר לתוכן – דילוג על התפריט הראשי ישירות אל התוכן.</li>
          <li>התאמה לניווט מקלדת.</li>
          <li>הגדלה / הקטנה של טקסט.</li>
          <li>ריווח בין אותיות / מילים / שורות.</li>
          <li>ניגודיות וצבע – גבוהה, הפוכה, שחור לבן.</li>
          <li>גופן קריא.</li>
          <li>הדגשת קישורים.</li>
          <li>מדריך קריאה.</li>
          <li>שינוי אייקון סמן עכבר.</li>
          <li>תיאור לתמונות.</li>
        </ul>
      </section>

      <section id="exclusions">
        <h2>החרגות</h2>
        <p>חשוב לציין, כי למרות מאמצינו להנגיש את כלל הדפים והאלמנטים באתר, ייתכן שיתגלו חלקים או יכולות שלא הונגשו כראוי או שטרם הונגשו.</p>
        <p>אנו פועלים לשפר את נגישות האתר שלנו כל העת, כחלק ממחויבותנו לאפשר לכלל האוכלוסייה להשתמש בו, כולל אנשים עם מוגבלות.</p>
      </section>

      <section id="contact">
        <h2>יצירת קשר בנושא נגישות</h2>
        <p>
          <strong>במידה ונתקלתם בבעיה בנושא נגישות באתר, נשמח לקבל הערות ובקשות באמצעות פנייה לרכז הנגישות שלנו:</strong>
        </p>
        <p>על מנת שנוכל לטפל בבעיה בדרך הטובה ביותר, אנו ממליצים מאוד לצרף פרטים מלאים ככל שניתן:</p>
        <ul>
          <li>תיאור הבעיה.</li>
          <li>מהי הפעולה שניסיתם לבצע.</li>
          <li>קישור לדף שבו גלשתם.</li>
          <li>סוג הדפדפן וגרסתו.</li>
          <li>מערכת הפעלה.</li>
          <li>סוג הטכנולוגיה המסייעת (במידה והשתמשתם).</li>
        </ul>
        <p>עמותת &quot;בדרכי&quot; תעשה ככל יכולה על מנת להנגיש את האתר בצורה המיטבית ולענות לפניות בצורה המקצועית והמהירה ביותר.</p>
        <p>רכז נגישות:</p>
        <address>
          הנהלה
          <br />
          <a href={PHONE_HREF} dir="ltr">
            {PHONE}
          </a>
          <br />
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </address>
        <p>תאריך עדכון הצהרת נגישות 09-06-2025</p>
      </section>
    </>
  )
}

function English() {
  const org = <span lang="he">עמותת &#8220;בדרכי&#8221;</span>
  return (
    <>
      <p>
        {org}, operating and managing the : https://dror-altun.co.il, is committed to ensuring the accessibility of its digital services to all citizens, with a special emphasis on improving access for individuals with
        disabilities.
      </p>
      <p>
        Significant resources have been allocated to guarantee the accessibility of our website, aiming to enhance the experience for individuals with diverse needs, including but not limited to motor disabilities,
        cognitive impairments, myopia, blindness or color blindness, hearing impairments, and the elderly population.
      </p>
      <p>
        The implementation of website accessibility has been carried out by &#8220;VEE – Website Accessibility.&#8221; Our website has been optimized for accessibility at level AA, adhering to the guidelines established by the
        Equal Rights for Persons with Disabilities Regulations WCAG2.2.
      </p>
      <p>
        Vee Company, the provider of website accessibility solutions, has ensured compatibility with popular web browsers and mobile devices. Extensive testing has been conducted using Jaws and NVDA screen readers.
        Additionally, we have implemented WCAG2.2 recommendations by the W3C organization to further enhance accessibility standards.
      </p>
      <p>
        Our website facilitates a straightforward process to switch to accessible mode. An accessibility icon is prominently placed on each webpage. Clicking on the icon opens the accessibility menu, allowing users to
        select desired accessibility functions. Please allow the page to load after making your selection to ensure the appropriate changes are applied.
      </p>
      <p>
        To revert the changes, simply click on the corresponding function in the menu again. Resetting the accessibility settings is also an option. The accessibility software is compatible with popular web browsers,
        such as Chrome, Firefox, Safari, and Opera.
      </p>
      <p>
        For an optimal experience with screen reader software, we recommend using the latest version of NVDA. The website&#8217;s design includes a semantic structure supporting assistive technologies and adheres to
        accepted usage patterns for keyboard navigation.
      </p>
      <p>
        Several improvements have been made to enhance accessibility on the site, including adaptation for screen readers, clear and intuitive navigation, organized content presentation, optimization for modern web
        browsers, compatibility with various screen sizes, and consistent structure across all pages. Alt text has been included for all images.
      </p>
      <p>
        The accessibility software provides essential functionalities, including adaptation for screen readers, flickering prevention, direct content access, keyboard navigation adjustment, text size adjustment,
        enhanced spacing, contrast and color options, legible font selection, highlighting links, reading guide, customizable mouse cursor, and image descriptions.
      </p>

      <section id="exclusions">
        <h2>Exclusions:</h2>
        <p>
          While diligent efforts have been made to ensure the accessibility of all pages and elements, it is acknowledged that there may still be instances where certain parts or functionalities are not fully accessible.
          Continuous efforts are underway to enhance accessibility and ensure inclusivity for all individuals, including those with disabilities.
        </p>
        <p>
          If you encounter accessibility issues on the website, please contact us with complete details, including a problem description, the action you attempted, the link to the page you browsed, browser type and
          version, operating system, and the type of assistive technology used.
        </p>
        <p>{org} is committed to addressing accessibility concerns promptly and professionally.</p>
      </section>

      <section id="contact">
        <h2>Contact us at:</h2>
        <address>
          <span lang="he">הנהלה</span>
          <br />
          <a href={PHONE_HREF}>{PHONE}</a>
          <br />
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </address>
        <p>Date of Accessibility Statement Update: 09-06-2025</p>
      </section>
    </>
  )
}

export default function Accessibility({ lang }: { lang: Lang }) {
  return (
    <>
      <section className={styles.intro} aria-labelledby="a11y-title">
        <div className={styles.introInner}>
          <h1 id="a11y-title" className={styles.h1}>
            {lang === 'he' ? 'הצהרת נגישות' : 'Accessibility Statement'}
          </h1>
          <p className={styles.year}>2025</p>
        </div>
      </section>
      <div className={styles.body}>
        <div className={styles.legal}>{lang === 'he' ? <Hebrew /> : <English />}</div>
      </div>
    </>
  )
}
