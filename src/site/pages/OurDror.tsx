import Image from 'next/image'
import type { CSSProperties } from 'react'
import Link from 'next/link'

import type { Lang } from '../../fields/shared'
import { Gallery } from '../components/Gallery'
import { getGallery } from '../data'
import { LINKS, href, t } from '../i18n'
import { encodePath } from '../urls'
import type { PageMeta } from './types'
import styles from './OurDror.module.css'

export const meta: Record<Lang, PageMeta> = {
  he: { title: "דרורי שלנו – סיפור חייו של דרור אלטון", description: "סיפור חייו של דרור אלטון ז״ל (1994–2023): ילדות בצורית, בית הספר, הצבא, כליל וארז, הימ״מ והקרב בצומת שער הנגב ב־7 באוקטובר. במילים שלו, בתמונות ובערכים שהשאיר." },
  en: { title: "Our Dror – the life of Dror Altun", description: "The life of Dror Altun (1994–2023): childhood in Tzurit, school, the army, Clil and Erez, the Yamam and the battle at Sha’ar HaNegev junction on October 7 – in his words, photos and values." },
}

const IMG = {
  hero: { src: '/images/2025/05/דרור-יחידה.jpeg', width: 1600, height: 1066 },
  childBag: {
    src: '/images/2026/07/WhatsApp-Image-2026-07-08-at-22.14.28.jpeg',
    width: 900,
    height: 1600,
  },
  childPlay: { src: '/images/2025/06/דרור-הנער-2.jpg', width: 1151, height: 959 },
  school: { src: '/images/2025/06/דרור-הנער-3.jpg', width: 1050, height: 1725 },
  army: {
    src: '/images/2025/05/תמונה-של-WhatsApp‏-2023-10-11-בשעה-12.37.47_d73e5ec9.jpg',
    width: 1024,
    height: 1024,
  },
  proposal: { src: '/images/2025/05/הצעת-הנישואין-באולימפוס.jpg', width: 1600, height: 1200 },
  dancing: { src: '/images/2025/05/רוקד-עם-כליל.jpg', width: 1200, height: 1600 },
  pregnant: { src: '/images/2025/05/בהריון.jpg', width: 1067, height: 1600 },
  yamam: { src: '/images/2025/05/דרור-במדי-יממ.jpg', width: 473, height: 1024 },
  lion: { src: '/images/2025/05/האריה.jpg', width: 1024, height: 680 },
  cap: { src: '/images/2025/05/מעמית-ד.jpg', width: 1200, height: 1600 },
  painting: { src: '/images/2026/04/ציור-הקרב.png', width: 1587, height: 1122 },
}

/** Images in the narrow (5/12) column of a chapter. */
const SIDE = '(max-width: 820px) 92vw, 470px'
const SIDE_HALF = '(max-width: 820px) 46vw, 230px'

/** Page texts, copied from the original pages. [[…]] marks a phrase in Dror's handwriting. */
const T = {
  he: {
    dates: '9.8.1994 – 7.10.2023',
    title: 'דרורי שלנו',
    heroQuote: '״בסמל הצוות שלנו יש אייל משולב עם אריה – אתה היית האריה״',
    heroParas: [
      'קשה לתאר במילים את דרור שלנו – בן אהוב, אח גדול, בן זוג ואבא, חבר אמיתי ולוחם.',
      'הוא נולד באמצע הקיץ, עם עיניים גדולות וסקרניות וחיוך שתמיד פתח לבבות. מילדותו דרור היה כולו טבע, תנועה, אהבה וחופש. בכל מקום שבו היה – מהשבילים הירוקים בצורית ועד לשוחות הקרב – דרור הביא איתו אור, נחישות, רוך ועוצמה.',
      'הוא רקד, ניגן, פיקד, אהב והוביל – תמיד עם כל הלב, תמיד באמונה עמוקה בדרך שלו.',
      'העמוד הזה הוא בית קטן לזכרו, מקום לשוב אליו כדי להיזכר, להתגעגע, ולהמשיך לשאת איתנו את דרור – כמו שהוא היה, וכמו שהוא תמיד יהיה בלב.',
    ],
    heroAlt: 'דרור אלטון במדי הימ״מ',
    navLabel: 'פרקים',
    nav: {
      childhood: 'ילדות',
      school: 'בית הספר',
      army: 'צבא',
      family: 'כליל וארז',
      yamam: 'ימ״מ',
      oct7: '7.10.2023',
      words: 'במילים שלו',
      gallery: 'גלריה',
      values: 'ערכים',
    },
    chapters: {
      childhood: {
        title: 'ילדות',
        alts: [
          'דרור כילד, עם תיק לבית הספר ובוגנוויליה ברקע',
          'דרור הילד משחק על מתקן בחוץ, רגליים פשוקות וחיוך',
        ],
        paras: [
          'דרור שלנו נולד ביום שלישי, ג׳ באלול תשנ״ד (9.8.1994) – בן צעיר לרותי ואבי, ואח אהוב לעמרי ויובל. הוא הגיע לעולם באמצע הקיץ, תינוק זהוב עם עיניים ענקיות ומלאות אור, חיוך רחב וסקרנות שלא נגמרת. כבר מההתחלה היה ברור – דרור לא סתם נושא את שמו. הוא היה כולו רוח חופשית, ילד של טבע, של מגע, של חקירה. בזמן שתינוקות אחרים ישבו בעגלול, דרור העדיף לשכב על האדמה, לשחק בחול, בבוץ, במים, לגעת באבנים, ללטף עלים. לא פעם תפס פטיש ביד והתחיל לדפוק מסמרים בגזע עץ, כמו מישהו שדווקא בגיל שלוש כבר ידע ליצור.',
          'העצמאות שלו הייתה חלק ממנו מהרגע הראשון. לא פחד משום דבר, לא חיכה לאף אחד. ״כבר כפעוט״, סיפרה אמא שלו בחיוך, ״הוא ידע לפתוח כל דלת שלא ננעלה כמו שצריך. באחת הפעמים פשוט חזר לבד מהגן, טיפס על כיסא ונכנס הביתה מהחלון. כשהתפלאתי איך עשה את זה, הוא רק אמר – [[׳את לא תחליטי עליי׳]].״',
          'זו לא הייתה מרדנות, זו הייתה דרוריות. רצון עמוק להבין את העולם, לעשות דברים בדרך שלו, ובקצב שלו – עם רגליים יחפות, ידיים מלוכלכות, ולב פתוח לרווחה. הילדות של דרור בצורית הייתה מלאה באור – שבילים פתוחים, ריח של אורנים, טיולים אינסופיים, ומרחב שבו יכל להיות בדיוק מי שהוא.',
        ],
      },
      school: {
        title: 'בית הספר',
        alts: ['דרור כנער במדי כדורגל'],
        paras: [
          'שנות בית הספר של דרור היו המשך טבעי לילדותו – מלאות תנועה, סקרנות, קשרים וחוויות. הוא התחיל בבית הספר היסודי ״הר גילון״, ואחר כך המשיך ל״משגב״, התיכון האזורי. בכל מקום שבו למד, דרור בלט – לא רק בלימודים או בספורט, אלא בעיקר באישיות שלו.',
          'הייתה בו איזו מנהיגות שקטה. לא כזאת שמכריזה על עצמה, אלא שנוכחת. דרור לא הרים את הקול כדי שיקשיבו לו – הוא פשוט היה שם, וכולם הרגישו את זה. הוא שידר ביטחון, הקשבה, ואיכפתיות כנה. ״תמיד היית מחייך,״ כתב לו אחד החברים מהתיכון, ״משדר רוגע ועוצמה, כאילו כל דבר נמצא במקום. היית טוב לכולם – פשוט בן אדם טוב.״',
          'החברים שלו ליוו אותו כל השנים – בצורית, בבית הספר, בחוגים, במסגרות השונות. ולכל אחד מהם, באמת לכל אחד, הייתה תחושה שדרור רואה אותו. מקשיב לו. שם בשבילו. הוא ידע לתת מקום, לגרום לאנשים סביבו להרגיש חשובים.',
          'דרור היה גם ספורטאי בנשמה – שיחק כדורגל מגיל צעיר, הצטיין בנבחרת הנוער של ״הפועל עירוני כרמיאל״, ורץ כמו אריה אחרי כל כדור. אבל לצד האינטנסיביות הזו על המגרש, הוא היה גם רקדן מחול, חלק מלהקות הריקוד של מועצת משגב – מפתיע, מקורי, עם גוף של שחקן ורגישות של אמן.',
          'בין מבחנים, טיולים שנתיים, הופעות וחברים – דרור היה פשוט הדרור שלו: כזה שמביא שמחה, נוכחות ואור לכל מקום שבו דרך.',
        ],
      },
      army: {
        title: 'צבא',
        alts: ['דרור במנהרה בגבול עזה, בשירות בהנדסה קרבית'],
        paras: [
          'האהבה של דרור לארץ לא הייתה סיסמה – היא הייתה חלק ממנו, טבעית ופשוטה, כמו לנשום. מגיל צעיר הוא דיבר על שירות משמעותי, על תרומה אמיתית. כשהתקרב הגיוס, הוא התאמן, קרא, חקר, שאף להגיע ליחידה מובחרת. הוא לא עשה את זה בשביל תואר או מעמד – אלא כי האמין שזאת השליחות שלו.',
          'וכשבדרך הופיע ליקוי רפואי קטן, כזה שסתם לרגע דלת אחת – דרור לא נשבר. הוא הסתכל קדימה ואמר: [[״אני אתן את כל כולי – לא משנה איפה אהיה.״]]',
          'הוא התגייס לחיל ההנדסה הקרבית במרץ 2013, וכמו בכל מקום אליו הגיע – מיד הפך לדמות בולטת, מוערכת ואהובה. בתוך האימונים הקשים, האתגרים והקצב הצבאי – דרור היה אי של יציבות ואור. תמיד שם בשביל אחרים, תמיד ראשון כשצריך, תמיד עושה מעבר למה שנדרש. כשהתקבל לקורס מפקדים, לא הפתיע אף אחד שהוא סיים אותו בהצטיינות.',
          'במהלך מבצע ״צוק איתן״ דרור התעקש להצטרף – לא מתוך הרפתקנות, אלא מתוך תחושת שליחות אמיתית. הוא כתב ביומנו על הרצון להיות שם, לתרום, להגן. הוא נכנס לעזה, לחם וחזר, והמשיך מיד לקורס הקצינים.',
          'כקצין, דרור היה כל מה שאפשר לקוות למצוא במפקד – מקצועי, קשוח כשצריך, אבל תמיד עם לב עצום. הוא דרש הרבה מחייליו – אבל נתן להם פי כמה. ״הוא לא היה רק מפקד,״ סיפר אחד מהם, ״הוא היה שם בשבילנו באמת – כמו אח גדול.״',
          'בשל ההצטיינות והמנהיגות שהפגין, מונה למפקד מחלקת הסיור – יחידה שפעלה בגבול עזה, בגילוי ובפירוק מנהרות. זה היה תפקיד מסוכן, מורכב – ודרור נשא אותו בגאון. הוא קיבל תעודת הצטיינות ממפקד החטיבה, אבל יותר מהכול – הוא קיבל את האהבה וההערכה של כל מי שעבד לצידו.',
          'גם אחרי השחרור – דרור לא שחרר. הקשרים עם החיילים, המפקדים, הפקודים – כולם נשמרו, כאילו היה להם עוד אח, אדם שתמיד אפשר לפנות אליו, שתמיד מקשיב, שתמיד זוכר.',
        ],
        quote: {
          text: '״זה היה השבוע הראשון ברובאית אחרי הפלוגת מסלול, היינו באימון בחומה (רמת הגולן). דרור, קצין, הגיע מקורס קצינים מלא מוטיבציה ומרץ. הייתי הנהג פומה שלו במחלקה. היו אלה ימי חורף, גשם ובוץ. לקחנו את הפומה והתחלנו נסיעה ליציאה מהבסיס. בש.ג האחורי יש שלולית מים שנראית קטנה, אבל כשנכנסה הפומה היא כיסתה את כולה. דרור כולו נבהל, קפץ מתא המפקד וצועק ״ביטטוןןן אתה בסדר?״ יצאתי החוצה כולי מכוסה בוץ והתחלנו לצחוק כאילו אנחנו מכירים שנים. משם התחילה ידידות מופלאה.״',
          by: 'הנהג של דרור במחלקה',
        },
      },
      family: {
        title: 'כליל וארז',
        alts: ['דרור וכליל בהצעת הנישואין באולימפוס', 'דרור וכליל רוקדים', 'דרור וכליל בהיריון'],
        paras: [
          'את כליל, אהבת חייו, דרור הכיר עוד כשהיו ילדים – בחטיבת הביניים. הוא היה אז בכיתה ז׳, וכששאלו אותו אם יתחתן אי פעם, ענה בביטחון: ״לא נראה לי.״ אבל כבר בכיתה ח׳ אמר: [[״כליל? היא תהיה אשתי.״]]',
          'הקשר ביניהם נרקם לאורך השנים, בעדינות ובקצב שלהם – שני אנשים צעירים, בוגרים מעבר לגילם, שמצאו אחד בשנייה שותפות אמיתית. הם טיילו יחד בעולם – טיפסו הרים בטנזניה, חצו נהרות בסין, נשמו אוויר דק בפסגות של נפאל. דרור לא התעלם מסכנות, אבל הוא לא נתן לפחדים לנהל אותו. הוא פשוט ראה בהם חלק מהדרך.',
          'באוגוסט 2020 הם התחתנו – חתונה קטנה, אינטימית, על חוף הים. הם כתבו יחד כתובה משלהם, שמתארת לא רק את האהבה שביניהם, אלא את החיים שרצו לבנות – שותפות שמבוססת על חברות, על ערכים, על צחוק, הקשבה, אמון.',
          'במרץ 2023 נולד בנם, ארז. תינוק יפהפה, עם עיניים גדולות, שדרור לא הפסיק להביט בהן. ״הוא היה בעננים,״ סיפרה כליל, ״לא ידע את נפשו מרוב אושר.״ בחצי השנה שבה הספיק להיות אבא, דרור העניק לארז כל מה שאפשר – אהבה, ביטחון, מגע, שירים בלילה, ידיים שמחבקות בדיוק כשצריך. גם כשחזר מאימונים מתישים או מימים עמוסים – הוא תמיד ידע לעצור, להתכופף, לחייך, ולהיות פשוט אבא.',
          'המשפחה הקטנה הזאת הייתה העולם שלו. המקום שבו דרור היה הכי הוא – רך, אוהב, מצחיק, נוכח. עם כליל וארז, הלב שלו היה שלם.',
        ],
      },
      yamam: {
        title: 'ימ״מ',
        alts: ['דרור בציוד מלא של הימ״מ'],
        paras: [
          'בינואר 2019, אחרי שכבר סיים שירות צבאי משמעותי כלוחם ומפקד, דרור שוב בחר ללכת אל המקום המאתגר ביותר – התנדבות לימ״מ, היחידה ללוחמה בטרור של משטרת ישראל. זה לא היה מובן מאליו. הוא כבר יכול היה לבחור בדרך קלה יותר, נוחה יותר. אבל דרור אף פעם לא חיפש נוחות – הוא חיפש משמעות.',
          'המסלול לא היה פשוט. האימונים היו קשים, מתישים – פיזית ונפשית. אבל דרור לא נשבר לרגע. הוא צלח הכל עם אותה נחישות שקטה, אותה מטרה ברורה בעיניים. הוא הפך ללוחם מן השורה, ואז למפקד, וגם לחבלן – תפקידים שביצע מתוך תחושת שליחות עמוקה, באחריות מלאה, ובענווה האופיינית לו.',
          'בימ״מ כולם הכירו את דרור. לא רק כמקצוען חד ומדויק, אלא כאדם שאפשר לסמוך עליו בכל מצב. הוא היה שם בשביל הלוחמים שלצידו – לא רק בקרב, אלא גם בשיחות הלילה, ברגעים השקטים. אחד שתמיד נשאר עד הסוף, שתמיד ראה את האדם שמאחורי המדים.',
          'במהלך שירותו השתתף בעשרות רבות של מבצעים מיוחדים, סיכל פיגועים, הציל חיים. והוא תמיד חזר עם חיוך. עם עיניים נוצצות מהסיפוק, עם הלב מלא מעשייה שבאה ממקום כל כך עמוק. ״דרור היה חד, צנוע, ואמיץ,״ סיפרו עליו חבריו ליחידה. ״הוא חי כל רגע כאילו ידע שהזמן יקר – ולא בזבז ממנו אפילו שנייה.״',
        ],
        quote: {
          text: '״אם ישאלו אותי מהו הרגע שבזכותו תמיד אזכור מיהו דרור עבורי, ולמה אני מעריץ אותו, תמיד אחזור לרגע שבו הוא הרוויח את האמון המוחלט שלי. זה היה רגע בלי הרבה מילים. עם מבט עמוק בעיניים. וכבוד הדדי עצום.״',
          by: 'חבר ליחידה',
        },
        lion: {
          text: '״בסמל הצוות שלנו יש אייל משולב עם אריה – אתה היית האריה.״',
          by: 'ניסים, חבר לצוות',
        },
        lionAlt: 'אריה בשחור־לבן',
      },
    },
    oct7: {
      paras: [
        'בשבת, שמחת תורה תשפ״ד – 7 באוקטובר 2023 – הדרור שלנו קם מוקדם מהרגיל. ברגע שהבשורה הקשה הגיעה על המתקפה הרצחנית של חמאס, הוא לא חיכה לקריאה. הוא ידע – זה הרגע לקום, ללכת, להגן.',
        'כמו תמיד, הוא היה מהראשונים לצאת. חדור מטרה, שקט, ממוקד. הוא ידע לאן הוא הולך, וידע למה. במהלך הקרב בדרום, דרור פעל בקור רוח יוצא דופן. ברגע אחד, כשהבחין במטען חבלה שעלול היה לפגוע בלוחמים שסביבו – הוא בחר לפעול. בידיים חשופות, תוך סיכון חייו, הוא נטרל את המטען והציל את חבריו.',
        'זו הייתה דרוריות טהורה – לא לחשוב על עצמו, לפעול מתוך אחריות, מתוך אהבה. לתת הכל – עד הסוף.',
        'דרור נפל בקרב בצומת שער הנגב. בן 29 בלבד, ובתוך חייו הקצרים – חיים שלמים כל כך. הוא הובא למנוחות בבית העלמין במשגב, מוקף במשפחתו, חבריו, אחיו לנשק, ובקהילה שלמה שלא הפסיקה לאהוב אותו – גם אחרי לכתו.',
        'הוא השאיר אחריו את כליל, אהבת חייו, את בנו ארז הקטן, הורים, אחים, משפחה וחברים – ואת כולנו, שממשיכים ללכת עם דרור בלב.',
        '״אני בא, אחי,״ הוא היה נוהג לומר – וזה בדיוק היה דרור. תמיד מגיע, תמיד נותן יד, תמיד עם חיוך ענק ועיניים שרואות הכל. הוא היה לוחם אמיץ – אבל לפני הכול, היה אדם חד־פעמי. והוא נשאר איתנו – באהבה הגדולה, בגעגוע, ובגאווה שלא נגמרת.',
      ],
      hand: '״ברור אחי, אני בא.״',
      h3: 'מגן קו ראשון',
      sideParas: [
        'כובע ״First Line Defender – מגן קו ראשון״ הוקדש לתשעת לוחמי הימ״מ שנפלו ב־7 באוקטובר 2023: דרור אלטון, משהאל שלמה, בר סיוון, יוראי אליהו כהן, אברהם הנקין, סטס שינקמן, אלכסיי שמקלוב, אבשלום פרץ וחן נחמיאס, זכרם לברכה.',
        '״הם היו מגיני קו ראשון, שהקריבו את היקר מכל כדי לשמור על אזרחי מדינת ישראל.״ על מכסה הקופסה – תמונותיהם וסיפור הקרב.',
      ],
      paintingCaption: '״קרב צומת שער הנגב״ – ציור לזכר דרור וחבריו',
      handTranslation: null,
      capAlt:
        'כובע ״מגן קו ראשון״ בקופסה, ועל המכסה תמונותיהם של תשעת לוחמי הימ״מ שנפלו ב־7 באוקטובר',
      paintingAlt: 'ציור: קרב צומת שער הנגב, לוחמי הימ״מ ליד רכב',
    },
    words: {
      title: 'במילים של דרור',
      sub: 'המשפטים שלו, בכתב ידו.',
      items: [
        {
          q: '״ברור אחי, אני בא.״',
          note: 'מה שהיה אומר לכל מי שביקש עזרה',
        },
        {
          q: '״אני תמיד פה להיות ידיים שמושכות למעלה, או מנוע דוחף קדימה״',
          note: 'משפט שלו, שהודפס על חולצות המשגביאדה של גילון וצורית',
        },
        {
          q: '״אני אתן את כל כולי – לא משנה איפה אהיה.״',
          note: 'לפני הגיוס',
        },
        {
          q: '״איך אוכל לעבור על הנוהל אם איני מכיר אותו?״',
          note: 'בקורס קצינים, כשלמד את כל ספרי הבטיחות',
        },
        {
          q: '״אני חושב שאחרי הכל ניצחנו את הזמן, כי גם כשהיה הרבה ממנו וגם כשהיה מעט – הספקנו יותר ממה שהוא נתן.״',
          note: 'מכתב לכליל, לפני הגיוס',
        },
        {
          q: '״אמא, אני אדם מאושר. יש לי אשה וילד שאני אוהב, משפחה נהדרת, חברים טובים, אני משרת ביחידה שאני אוהב… טוב לי.״',
          note: 'לאמא, יומיים לפני 7 באוקטובר',
        },
      ],
    },
    values: {
      title: 'הערכים של דרור',
      sub: 'הערכים שהנחו אותו, בכתב ידו. הם יהיו גם החצרות והשבילים של ״מעלות דרור״.',
      items: [
        {
          he: 'משפחתיות',
          en: null,
          size: 'l',
          color: 'green',
          rot: -4,
        },
        {
          he: 'אהבה',
          en: null,
          size: 'l',
          color: 'green',
          rot: 2,
        },
        {
          he: 'נאמנות',
          en: null,
          size: 's',
          color: 'muted',
          rot: -1,
        },
        {
          he: 'עזרה',
          en: null,
          size: 'm',
          color: 'green',
          rot: 3,
        },
        {
          he: 'אחריות',
          en: null,
          size: 'm',
          color: 'brown',
          rot: -2,
        },
        {
          he: 'מעורבות חברתית',
          en: null,
          size: 's',
          color: 'green',
          rot: 1,
        },
        {
          he: 'סולידריות',
          en: null,
          size: 's',
          color: 'muted',
          rot: -3,
        },
        {
          he: 'רעות',
          en: null,
          size: 'l',
          color: 'green',
          rot: 2,
        },
        {
          he: 'כבוד',
          en: null,
          size: 'm',
          color: 'green',
          rot: 0,
        },
        {
          he: 'אהבת האדם',
          en: null,
          size: 'm',
          color: 'muted',
          rot: -2,
        },
        {
          he: 'מצוינות',
          en: null,
          size: 'm',
          color: 'green',
          rot: 3,
        },
        {
          he: 'מקצועיות',
          en: null,
          size: 's',
          color: 'brown',
          rot: -1,
        },
        {
          he: 'אמינות',
          en: null,
          size: 's',
          color: 'green',
          rot: 2,
        },
        {
          he: 'יושרה',
          en: null,
          size: 'm',
          color: 'muted',
          rot: -3,
        },
        {
          he: 'נחישות',
          en: null,
          size: 'm',
          color: 'green',
          rot: 1,
        },
        {
          he: 'דוגמה אישית',
          en: null,
          size: 'm',
          color: 'green',
          rot: -2,
        },
        {
          he: 'אומץ לב',
          en: null,
          size: 'l',
          color: 'muted',
          rot: 2,
        },
        {
          he: 'אהבת הארץ',
          en: null,
          size: 'l',
          color: 'green',
          rot: -1,
        },
        {
          he: 'יהדות',
          en: null,
          size: 's',
          color: 'brown',
          rot: 3,
        },
        {
          he: 'אחוות לוחמים',
          en: null,
          size: 'm',
          color: 'green',
          rot: -2,
        },
        {
          he: 'אהבת החיים',
          en: null,
          size: 'l',
          color: 'muted',
          rot: 1,
        },
      ],
    },
    storiesLink: 'משפחה וחברים מספרים',
  },
  en: {
    dates: '9.8.1994 – 7.10.2023',
    title: 'Our Dror',
    heroQuote: '“In our team’s emblem there’s a deer combined with a lion – you were the lion”',
    heroParas: [
      'It’s hard to describe our Dror in words – beloved son, big brother, spouse and father, true friend and warrior.',
      'He was born in the middle of summer, with big, curious eyes and a smile that always opened hearts. From childhood, Dror was all nature, movement, love and freedom. Everywhere he went – from the green paths of Tzurit to the combat trenches – Dror brought with him light, determination, gentleness and strength.',
      'He danced, played music, commanded, loved and led – always with his whole heart, always with deep faith in his path.',
      'This page is a small home for his memory, a place to return to in order to remember, to miss, and to continue carrying Dror with us – as he was, and as he will always be in our hearts.',
    ],
    heroAlt: 'Dror Altun in Yamam uniform',
    navLabel: 'Chapters',
    nav: {
      childhood: 'Childhood',
      school: 'School',
      army: 'Army',
      family: 'Clil and Erez',
      yamam: 'Yamam',
      oct7: '7.10.2023',
      words: 'In his words',
      gallery: 'Gallery',
      values: 'Values',
    },
    chapters: {
      childhood: {
        title: 'Childhood',
        alts: [
          'Dror as a boy, with his school bag and bougainvillea behind him',
          'Young Dror playing outdoors, legs spread wide and smiling',
        ],
        paras: [
          'Our Dror was born on Tuesday, the 3rd of Elul 5754 (August 9, 1994) – lastborn son to Ruti and Avi, and beloved brother to Omri and Yuval. He came into the world in the middle of summer, a golden baby with enormous eyes full of light, a wide smile and endless curiosity.',
          'From the very beginning it was clear – Dror didn’t just bear his name, meaning Freedom, he embodied it. He was pure free spirit, a child of nature, of touch, of exploration. While other babies sat in their strollers, Dror preferred to lie on the ground, play in sand, in mud, in water, touch stones, caress leaves. More than once he grabbed a hammer and started pounding nails into a tree trunk, like someone who even at age three already knew how to create.',
          'His independence was part of him from day one. He wasn’t afraid of anything, didn’t wait for anyone. “Even as a toddler,” his mother told with a smile, “he knew how to open any door that wasn’t properly locked. Once he simply came home alone from kindergarten, climbed on a chair and entered the house through the window. When I wondered how he did it, he just said – ‘You don’t get to decide for me.’”',
          'This wasn’t rebellion, this was Dror-ness. A deep desire to understand the world, to do things his way, and at his pace – with bare feet, dirty hands, and a heart wide open. Dror’s childhood in Tzurit was full of light – open paths, the scent of pine trees, endless hikes, and expanses where he could be exactly who he was.',
        ],
      },
      school: {
        title: 'School',
        alts: ['Dror as a teenager in his soccer kit'],
        paras: [
          'Dror’s school years were a natural continuation of his childhood – full of movement, curiosity, connections and experiences. He started at “Har Gilon” elementary school, and then continued at “Misgav,” the regional high school. Everywhere he studied, Dror stood out – not just in studies or sports, but mainly in his personality.',
          'There was a kind of quiet leadership in him. Not the kind that announces itself, but one that’s simply present. Dror didn’t raise his voice to get people to listen to him – he was simply there, and everyone felt it. He radiated confidence, attentiveness, and genuine caring. “You were always smiling,” wrote one of his high school friends, “radiating calm and strength, as if everything was in its place. You were good to everyone – simply a good person.”',
          'His friends accompanied him through all the years – in Tzurit, at school, in extracurricular activities, in various frameworks. And each one of them, truly each one, had the feeling that Dror saw them. Listened to them. Was there for them. He knew how to make room, to make the people around him feel important.',
          'Dror was also an athlete at heart – played soccer from a young age, excelled on the youth team of “Hapoel Karmiel,” and ran like a lion after every ball. But alongside this force on the playing field, he was also a dancer, part of the Misgav Council’s dance troupes – surprising, original, with an athlete’s body and an artist’s sensitivity.',
          'Between exams, annual trips, performances and friends – Dror was simply his own kind of freedom: someone who brought joy, presence and light to every place he walked.',
        ],
      },
      army: {
        title: 'Army',
        alts: ['Dror in a tunnel on the Gaza border, serving in Combat Engineering'],
        paras: [
          'Dror’s love for his country wasn’t a slogan – it was part of him, natural and simple, like breathing. From a young age he spoke of meaningful service, of real contribution. As his enlistment approached, he trained, read, researched, aspired to reach an elite unit. He didn’t do this for a title or status – but because he believed this was his mission.',
          'And when a minor medical issue appeared along the way, one that simply closed one door for a moment – Dror didn’t break. He looked forward and said: “I’ll give my all – no matter where I’ll be.”',
          'He enlisted in the Combat Engineering Corps in March 2013, and like every place he arrived – he immediately became a prominent, respected and beloved figure. During harsh training, challenges and military pace – Dror was an island of stability and light. Always there for others, always first when needed, always doing beyond what was required. When he was accepted to the commanders’ course, no one was surprised that he finished it with distinction.',
          'During Operation “Protective Edge,” Dror insisted on joining – not out of adventurousness, but from a genuine sense of mission. He wrote in his diary about the desire to be there, to give, to protect. He entered Gaza, fought and returned, and immediately continued to the officers’ course.',
          'As an officer, Dror was everything one could hope to find in a commander – professional, tough when necessary, but always with an enormous heart. He demanded a lot from his soldiers – but gave them many times more. “He wasn’t just a commander,” one of them said, “he was really there for us – like a big brother.”',
          'Due to the excellence and leadership he demonstrated, he was appointed commander of the reconnaissance platoon – a unit that operated on the Gaza border, discovering and dismantling infiltration tunnels. It was a dangerous, complex role – and Dror carried it out brilliantly. He received a certificate of excellence from the brigade commander, but more than anything – he received the love and appreciation of everyone who worked alongside him.',
          'Even after he finished his service – Dror didn’t let go. The connections with the soldiers, commanders, subordinates – all were preserved, as if they had another brother, someone they could always turn to, who always listened, who always remembered.',
        ],
        quote: {
          text: '“It was the first week in the company after the track course, we were training in Homa (Golan Heights). Dror, an officer, came from the officers’ course full of motivation and energy. I was his Puma driver in the platoon. These were winter days of rain and mud. We took the Puma and started driving to leave the base. At the back gate there’s a puddle that looked small, but when the Puma entered it, it covered the whole vehicle. Dror was startled, jumped out of the commander’s hatch and shouted ‘Bittonnn! Are you okay?!’ I came out completely covered in mud and we started laughing as if we’d known each other for years. This was the beginning of a beautiful friendship.”',
          by: 'Dror’s platoon driver',
        },
      },
      family: {
        title: 'Clil and Erez',
        alts: [
          'Dror and Clil at the proposal on Mount Olympus',
          'Dror and Clil dancing',
          'Dror and Clil expecting Erez',
        ],
        paras: [
          'Dror met Clil, the love of his life, when they were still children – in middle school. He was then in seventh grade, and when asked if he would ever get married, he answered confidently: “I don’t think so.” But in eighth grade he already said: “Clil? She’ll be my wife.”',
          'Their relationship was woven over the years, gently and at their own pace – two young people, mature beyond their years, who found true partnership in each other. They traveled the world together – climbed mountains in Tanzania, crossed rivers in China, breathed thin air on the peaks of Nepal. Dror didn’t ignore dangers, but he didn’t let fears control him. He simply saw them as part of the journey.',
          'In August 2020 they married – a small, intimate wedding on the beach. They wrote their own vows together, describing not only the love between them, but the life they wanted to build – a partnership based on friendship, on values, on laughter, listening, trust.',
          'In March 2023 their son Erez was born. A beautiful baby, with big eyes that Dror couldn’t stop gazing into. “He was over the moon,” Clil recounted, “beside himself with joy.” During the six months he got to be a father, Dror gave Erez everything possible – love, security, touch, songs at night, hands that embraced exactly when needed. Even when he returned from exhausting training or demanding days – he always knew how to stop, bend down, smile, and simply be a father.',
          'This small family was his world. The place where Dror was most himself – gentle, loving, funny, present. With Clil and Erez, his heart was whole.',
        ],
      },
      yamam: {
        title: 'Yamam',
        alts: ['Dror in full Yamam gear'],
        paras: [
          'In January 2019, after already completing meaningful military service as a fighter and commander, Dror again chose to go to the most challenging place – volunteering for Yamam, the Israel Police’s counter-terrorism unit. This wasn’t an obvious path. He could have chosen an easier, more comfortable one. But Dror never sought comfort – he sought meaning.',
          'The service wasn’t simple. The training was harsh, exhausting – physically and mentally. But Dror never broke, not for a moment. He did everything with that same quiet determination, that same clear goal in his eyes. He became a fighter, then a commander, and also a sapper – roles he performed with a deep sense of mission, with complete responsibility, and with his characteristic humility.',
          'In Yamam everyone knew Dror. Not just as a sharp and precise professional, but as someone you could rely on in any situation. He was there for the fighters beside him – not just in battle, but also in nighttime conversations, in quiet moments. Someone who always stayed the course, who always saw the person behind the uniform.',
          'During his service he participated in dozens of special operations, thwarted terror attacks, saved lives. And he always returned with a smile. With eyes sparkling from satisfaction, with a heart full from action that came from such a deep place. “Dror was sharp, modest, and brave,” his unit comrades said about him. “He lived every moment as if he knew time was precious – and didn’t waste even a second of it.”',
        ],
        quote: {
          text: '“If you ask me what moment I will always remember about Dror, and why I admire him, I will always return to the moment he earned my absolute trust. It was a moment with few words, with a deep look in his eyes, and immense mutual respect.”',
          by: 'A unit comrade',
        },
        lion: {
          text: '“In our team’s emblem there’s a deer combined with a lion – you were the lion.”',
          by: 'Nissim, teammate',
        },
        lionAlt: 'A lion in black and white',
      },
    },
    oct7: {
      paras: [
        'On Saturday, Simchat Torah 5784 – October 7, 2023 – our Dror woke up earlier than usual. The moment the terrible news came about Hamas’s murderous attack, he didn’t wait for a call. He knew – this was the moment to get up, go, protect.',
        'As always, he was among the first to leave. Filled with purpose, quiet, focused. He knew where he was going, and he knew why. During the battle in the south, Dror acted with exceptional composure. In one moment, when he spotted an explosive device that could have harmed the fighters around him – he chose to act. With bare hands, risking his life, he neutralized the device and saved his comrades.',
        'This was pure Dror-ness – not thinking about himself, acting from responsibility, from love. Giving everything – until the end.',
        'Dror fell in battle at the Sha’ar HaNegev junction. Only 29 years old, and within his short life – such a complete life. He was laid to rest in the cemetery in Misgav, surrounded by his family, friends, brothers-in-arms, and an entire community that never stopped loving him – even after he left.',
        'He left behind Clil, the love of his life, his little son Erez, parents, brothers, family and friends – and all of us, who continue to walk with Dror in our hearts.',
        '“I’m coming, brother,” he used to say – and that was exactly Dror. Always coming, always lending a hand, always with a huge smile and eyes that saw everything. He was a brave warrior – but above all, he was a one-of-a-kind person. And he remains with us – in the great love, in the longing, and in the endless pride.',
      ],
      hand: '״ברור אחי, אני בא.״',
      h3: 'First Line Defender',
      sideParas: [
        'The “First Line Defender” cap was dedicated to the nine Yamam fighters who fell on October 7, 2023: Dror Altun, Mishael Shlomo, Bar Sivan, Yorai Eliyahu Cohen, Avraham Henkin, Stas Shinkman, Alexei Shmaklov, Avshalom Peretz and Chen Nachmias, of blessed memory.',
        '“They were the first line of defense, who gave what was most precious to protect the citizens of Israel.” Their photos and the story of the battle are printed inside the lid.',
      ],
      paintingCaption:
        '“The Battle of Sha’ar HaNegev Junction” – a painting in memory of Dror and his comrades',
      handTranslation: '“Of course, brother, I’m coming.”',
      capAlt:
        'The “First Line Defender” cap in its box; the lid shows the nine Yamam fighters who fell on October 7',
      paintingAlt: "Painting: the battle at Sha'ar HaNegev junction, Yamam fighters beside a car",
    },
    words: {
      title: 'In Dror’s words',
      sub: 'His own sentences, set in his own handwriting.',
      items: [
        {
          q: '״ברור אחי, אני בא.״',
          note: '“Of course, brother, I’m coming.” – what he said to anyone who asked for help',
        },
        {
          q: '״אני תמיד פה להיות ידיים שמושכות למעלה, או מנוע דוחף קדימה״',
          note: '“I’m always here to be the hands that pull you up, or the engine that pushes forward.” – printed on the Gilon and Tzurit community shirts',
        },
        {
          q: '״אני אתן את כל כולי – לא משנה איפה אהיה.״',
          note: '“I’ll give my all – no matter where I’ll be.” – before enlisting',
        },
        {
          q: '״איך אוכל לעבור על הנוהל אם איני מכיר אותו?״',
          note: '“How can I break the rule if I don’t know it?” – at officers’ course, after studying every safety manual',
        },
        {
          q: '״אני חושב שאחרי הכל ניצחנו את הזמן, כי גם כשהיה הרבה ממנו וגם כשהיה מעט – הספקנו יותר ממה שהוא נתן.״',
          note: '“I think that after all, we beat time – whether there was a lot of it or a little, we managed more than it gave us.” – a letter to Clil, before he enlisted',
        },
        {
          q: '״אמא, אני אדם מאושר. יש לי אשה וילד שאני אוהב, משפחה נהדרת, חברים טובים, אני משרת ביחידה שאני אוהב… טוב לי.״',
          note: '“Mom, I’m a happy man… life is good.” – to his mother, two days before October 7',
        },
      ],
    },
    values: {
      title: 'Dror’s values',
      sub: 'The values that guided him, in his own handwriting. They will also shape the courtyards and paths of Ma’alot Dror.',
      items: [
        {
          he: 'משפחתיות',
          en: 'Family',
          size: 'l',
          color: 'green',
          rot: -4,
        },
        {
          he: 'אהבה',
          en: 'Love',
          size: 'l',
          color: 'green',
          rot: 2,
        },
        {
          he: 'נאמנות',
          en: 'Loyalty',
          size: 's',
          color: 'muted',
          rot: -1,
        },
        {
          he: 'עזרה',
          en: 'Helping others',
          size: 'm',
          color: 'green',
          rot: 3,
        },
        {
          he: 'אחריות',
          en: 'Responsibility',
          size: 'm',
          color: 'brown',
          rot: -2,
        },
        {
          he: 'מעורבות חברתית',
          en: 'Social involvement',
          size: 's',
          color: 'green',
          rot: 1,
        },
        {
          he: 'סולידריות',
          en: 'Solidarity',
          size: 's',
          color: 'muted',
          rot: -3,
        },
        {
          he: 'רעות',
          en: 'Camaraderie',
          size: 'l',
          color: 'green',
          rot: 2,
        },
        {
          he: 'כבוד',
          en: 'Respect',
          size: 'm',
          color: 'green',
          rot: 0,
        },
        {
          he: 'אהבת האדם',
          en: 'Love of people',
          size: 'm',
          color: 'muted',
          rot: -2,
        },
        {
          he: 'מצוינות',
          en: 'Excellence',
          size: 'm',
          color: 'green',
          rot: 3,
        },
        {
          he: 'מקצועיות',
          en: 'Professionalism',
          size: 's',
          color: 'brown',
          rot: -1,
        },
        {
          he: 'אמינות',
          en: 'Reliability',
          size: 's',
          color: 'green',
          rot: 2,
        },
        {
          he: 'יושרה',
          en: 'Integrity',
          size: 'm',
          color: 'muted',
          rot: -3,
        },
        {
          he: 'נחישות',
          en: 'Determination',
          size: 'm',
          color: 'green',
          rot: 1,
        },
        {
          he: 'דוגמה אישית',
          en: 'Personal example',
          size: 'm',
          color: 'green',
          rot: -2,
        },
        {
          he: 'אומץ לב',
          en: 'Courage',
          size: 'l',
          color: 'muted',
          rot: 2,
        },
        {
          he: 'אהבת הארץ',
          en: 'Love of the land',
          size: 'l',
          color: 'green',
          rot: -1,
        },
        {
          he: 'יהדות',
          en: 'Judaism',
          size: 's',
          color: 'brown',
          rot: 3,
        },
        {
          he: 'אחוות לוחמים',
          en: 'Brotherhood in arms',
          size: 'm',
          color: 'green',
          rot: -2,
        },
        {
          he: 'אהבת החיים',
          en: 'Love of life',
          size: 'l',
          color: 'muted',
          rot: 1,
        },
      ],
    },
    storiesLink: 'Family & Friends Share',
  },
}

const CHAPTERS = [
  'childhood',
  'school',
  'army',
  'family',
  'yamam',
  'oct7',
  'words',
  'gallery',
  'values',
] as const

/** A paragraph whose [[…]] parts are set in the handwritten font. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\[\[(.*?)\]\]/).map((part, i) =>
        i % 2 ? (
          <span key={i} className="hand-in">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  )
}

function Paras({ list }: { list: string[] }) {
  return list.map((p, i) => (
    <p key={i}>
      <Rich text={p} />
    </p>
  ))
}

function Quote({ text, by }: { text: string; by: string }) {
  return (
    <figure className={styles.quote}>
      <blockquote>{text}</blockquote>
      <figcaption>{by}</figcaption>
    </figure>
  )
}

/** Hebrew handwriting inside the English page. */
const heAttrs = (lang: Lang) => (lang === 'he' ? {} : ({ lang: 'he', dir: 'rtl' } as const))

export default async function OurDror({ lang }: { lang: Lang }) {
  const L = T[lang]
  const C = L.chapters
  const photos = await getGallery(lang)

  return (
    <>
      <section className={`topo ${styles.hero}`} data-hero>
        <div className={`${styles.ch} ${styles.heroGrid}`}>
          <div className={`hero-text ${styles.heroText}`}>
            <p className={styles.dates}>{L.dates}</p>
            <h1 className={styles.h1}>{L.title}</h1>
            <p className={styles.heroQuote}>{L.heroQuote}</p>
            {L.heroParas.map((p, i) => (
              <p key={i} className={styles.heroP}>
                {p}
              </p>
            ))}
          </div>
          <Image
            className={styles.heroImg}
            {...IMG.hero}
            alt={L.heroAlt}
            sizes="(max-width: 820px) 100vw, 690px"
            preload
          />
        </div>
      </section>

      <nav className={styles.chapters} aria-label={L.navLabel}>
        <div className={styles.chaptersInner}>
          {CHAPTERS.map((id) => (
            <a key={id} href={`#${id}`}>
              {L.nav[id]}
            </a>
          ))}
        </div>
      </nav>

      <section id="childhood" className={`${styles.chapter} ${styles.first}`}>
        <div className={styles.ch}>
          <div>
            <h2 className={styles.h2}>{C.childhood.title}</h2>
            <div className={styles.pair}>
              <Image
                className={styles.portrait}
                {...IMG.childBag}
                alt={C.childhood.alts[0]}
                sizes={SIDE_HALF}
              />
              <Image
                className={`${styles.portrait} ${styles.posPlay}`}
                {...IMG.childPlay}
                alt={C.childhood.alts[1]}
                sizes={SIDE_HALF}
              />
            </div>
          </div>
          <div className={styles.text}>
            <Paras list={C.childhood.paras} />
          </div>
        </div>
      </section>

      <section id="school" className={styles.chapter}>
        <div className={styles.ch}>
          <div>
            <h2 className={styles.h2}>{C.school.title}</h2>
            <Image className={styles.tall} {...IMG.school} alt={C.school.alts[0]} sizes={SIDE} />
          </div>
          <div className={styles.text}>
            <Paras list={C.school.paras} />
          </div>
        </div>
      </section>

      <section id="army" className={styles.chapter}>
        <div className={styles.ch}>
          <div>
            <h2 className={styles.h2}>{C.army.title}</h2>
            <Image
              className={`${styles.tall} ${styles.posArmy}`}
              {...IMG.army}
              alt={C.army.alts[0]}
              sizes={SIDE}
            />
          </div>
          <div className={styles.text}>
            <Paras list={C.army.paras} />
            <Quote {...C.army.quote} />
          </div>
        </div>
      </section>

      <section id="family" className={styles.chapter}>
        <div className={styles.ch}>
          <div>
            <h2 className={styles.h2}>{C.family.title}</h2>
            <div className={styles.pair}>
              <Image
                className={styles.wide}
                {...IMG.proposal}
                alt={C.family.alts[0]}
                sizes={SIDE}
              />
              <Image
                className={styles.portrait}
                {...IMG.dancing}
                alt={C.family.alts[1]}
                sizes={SIDE_HALF}
              />
              <Image
                className={styles.portrait}
                {...IMG.pregnant}
                alt={C.family.alts[2]}
                sizes={SIDE_HALF}
              />
            </div>
          </div>
          <div className={styles.text}>
            <Paras list={C.family.paras} />
          </div>
        </div>
      </section>

      <section id="yamam" className={styles.chapter}>
        <div className={styles.ch}>
          <div>
            <h2 className={styles.h2}>{C.yamam.title}</h2>
            <Image
              className={`${styles.tall} ${styles.posYamam}`}
              {...IMG.yamam}
              alt={C.yamam.alts[0]}
              sizes={SIDE}
            />
          </div>
          <div className={styles.text}>
            <Paras list={C.yamam.paras} />
            <Quote {...C.yamam.quote} />
            <figure className={styles.lion}>
              <Image {...IMG.lion} alt={C.yamam.lionAlt} sizes="(max-width: 820px) 46vw, 340px" />
              <figcaption>
                <span className={styles.lionQuote}>{C.yamam.lion.text}</span>
                <span className={styles.lionBy}>{C.yamam.lion.by}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="oct7" className={styles.oct7}>
        <div className={`topo ${styles.oct7Card}`}>
          <h2 className={styles.h2}>{L.nav.oct7}</h2>
          <div className={styles.oct7Text}>
            {L.oct7.paras.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className={`hand ${styles.oct7Hand}`} {...heAttrs(lang)}>
              {L.oct7.hand}
            </p>
            {L.oct7.handTranslation ? (
              <p className={styles.oct7Tr}>{L.oct7.handTranslation}</p>
            ) : null}
          </div>
          <div className={`${styles.ch} ${styles.defender}`}>
            <figure>
              <Image className={styles.portrait} {...IMG.cap} alt={L.oct7.capAlt} sizes={SIDE} />
            </figure>
            <div>
              <h3 className={styles.h3}>{L.oct7.h3}</h3>
              <p className={styles.defP}>{L.oct7.sideParas[0]}</p>
              <p className={`${styles.defP} ${styles.defNote}`}>{L.oct7.sideParas[1]}</p>
              <figure className={styles.painting}>
                <Image
                  {...IMG.painting}
                  alt={L.oct7.paintingAlt}
                  sizes="(max-width: 820px) 92vw, 640px"
                />
                <figcaption>{L.oct7.paintingCaption}</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section id="words" className={styles.words}>
        <div className="container">
          <h2 className={styles.h2}>{L.words.title}</h2>
          <p className={styles.sub}>{L.words.sub}</p>
          <div className={styles.cards}>
            {L.words.items.map((w, i) => (
              <figure key={i} className={`lift ${styles.card}`}>
                <blockquote className="hand" {...heAttrs(lang)}>
                  {w.q}
                </blockquote>
                <figcaption>{w.note}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className={styles.gallery}>
        <div className="container">
          <Gallery lang={lang} photos={photos} />
        </div>
      </section>

      <section id="values" className={`topo ${styles.values}`}>
        <div className="container">
          <h2 className={styles.valuesH2}>{L.values.title}</h2>
          <p className={styles.valuesSub}>{L.values.sub}</p>
          <div className={styles.paper}>
            <span aria-hidden className={styles.margin} />
            <ul className={styles.valueList} lang="he" dir="rtl">
              {L.values.items.map((v) => (
                <li key={v.he}>
                  <span
                    className={`hand ${styles.value} ${styles[v.size]} ${styles[v.color]}`}
                    style={{ '--r': `${v.rot}deg` } as CSSProperties}
                  >
                    {v.he}
                  </span>
                  {v.en ? (
                    <span className={styles.valueEn} lang="en" dir="ltr">
                      {v.en}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.actions}>
            <a
              className="btn btn-gold btn-lg"
              href={LINKS.donateQuick}
              target="_blank"
              rel="noopener"
            >
              {t('donateQuick', lang)}
            </a>
            <a className="btn btn-dark btn-lg" href={LINKS.donateTax[lang]}>
              {t('donateTax', lang)}
            </a>
            <Link className="btn btn-ghost-light btn-lg" href={encodePath(href('stories', lang))}>
              {L.storiesLink}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
