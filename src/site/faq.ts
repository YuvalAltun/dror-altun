import type { Lang } from '../fields/shared'
import type { Fundraising } from './data'
import { formatDate, formatShekels } from './i18n'

export type FaqItem = { q: string; a: string }

/**
 * Questions donors and visitors ask, answered with facts that appear elsewhere on the site.
 * Shown on the Ma'alot Dror and donate pages, published as FAQPage structured data and in /llms.txt.
 */
export function getFaq(lang: Lang, fund: Fundraising): FaqItem[] {
  const raised = formatShekels(fund.raised, lang)
  const goal = formatShekels(fund.goal, lang)
  const asOf = fund.asOf ? formatDate(fund.asOf, lang) : null
  if (lang === 'he')
    return [
      {
        q: 'מי היה דרור אלטון?',
        a: 'רס״מ דרור אלטון ז״ל (1994–2023), ילד של חופש מצורית שבגליל, היה לוחם, חבלן ומפקד בימ״מ. ב־7 באוקטובר 2023 היה מהראשונים לצאת דרומה. בקרב בצומת שער הנגב נטרל בידיים חשופות מטען חבלה שסיכן את הלוחמים שסביבו, הציל את חבריו לצוות – ונפל באותו קרב. דרור היה בעלה של כליל, אבא של ארז, הבן של רותי ואבי ואח של עמרי ויובל.',
      },
      {
        q: 'מה זה ״מעלות דרור״?',
        a: '״מעלות דרור״ הוא אתר הנצחה, חינוך וקהילה שמוקם לזכרו של דרור על שלוחה סלעית בצורית, מול נוף הגליל שאהב: צומת שבילים למטיילים ולרוכבים, מפלסים, קיר טיפוס, פינות ישיבה וחצרות – ובכל אחת מהן ערך שהיה קרוב לליבו. האתר משתלב בשטח הסלעי בלי לפצוע את הנוף.',
      },
      {
        q: 'איפה נמצא האתר?',
        a: 'על השלוחה ביישוב צורית, בגליל המערבי. בעמוד ״מעלות דרור״ יש קישורי ניווט ב־Waze וב־Google Maps. העבודות בשטח כבר התחילו.',
      },
      {
        q: 'כמה כסף גויס עד היום?',
        a: `עד כה נאספו ${raised} מתוך יעד של ${goal} (${fund.percent}% מהיעד)${asOf ? `, נכון ל־${asOf}` : ''}.`,
      },
      {
        q: 'לאן הולכת התרומה?',
        a: `תקציב ההקמה הוא ${goal}, ללא הוצאות שכר. הוא כולל עלויות בינוי, מתכננים, הכנת האתר לבינוי, רכישות לתכסית (עצים, ספסלים), מיזמי הנצחה (ספורט, חולצות, בתי ספר), חיבור חשמל, חיבור מים, סליקה והוצאות כלליות. הפירוט המלא מופיע בעמוד ״מעלות דרור״ ובתיק התורם.`,
      },
      {
        q: 'איך תורמים?',
        a: 'יש שתי דרכים. תרומה מהירה ללא זיכוי מס: ב־bit, בכרטיס אשראי, ב־Google Pay או ב־Apple Pay, בכמה שניות ובלי הרשמה, דרך מערכת התשלומים Grow – זו הדרך המועדפת עלינו. תרומה עם קבלה מוכרת לצורכי מס: בכרטיס אשראי, ב־bit או ב־PayPal, דרך קרן IsraelGives; לוקח כדקה.',
      },
      {
        q: 'מי עומד מאחורי המיזם ואיך יוצרים קשר?',
        a: 'עמותת ״בדרכי״ ע״ש דרור אלטון, שהקימו משפחתו וחבריו כדי להנציח את זכרו ופועלו. אפשר לפנות בוואטסאפ או בטלפון 058-4987243, ובאימייל itzik@dror-altun.co.il. כתובת: רחוב התמר 3, ת.ד. 10, צורית 2010400.',
      },
    ]
  return [
    {
      q: 'Who was Dror Altun?',
      a: 'SFC Dror Altun (1994–2023), a free-spirited child from Tzurit in the Galilee, was a fighter, sapper and commander in the Yamam, the Israel Police national counter-terrorism unit. On October 7, 2023 he was among the first to head south. In the battle at Sha’ar HaNegev junction he neutralised, with his bare hands, an explosive device that endangered the fighters around him, saved his teammates – and fell in that battle. Dror was Clil’s husband, Erez’s father, the son of Ruti and Avi and the brother of Omri and Yuval.',
    },
    {
      q: 'What is Ma’alot Dror?',
      a: 'Ma’alot Dror is a memorial, education and community site being built in Dror’s memory on a rocky ridge in Tzurit, facing the Galilee landscape he loved: a junction of hiking and cycling trails, levels, a climbing wall, seating corners and courtyards, each dedicated to a value close to his heart. The site blends into the rocky terrain without harming the landscape.',
    },
    {
      q: 'Where is the site?',
      a: 'On the ridge in the community of Tzurit, in the Western Galilee, Israel. The Ma’alot Dror page has Waze and Google Maps navigation links. Work on the ground has already begun.',
    },
    {
      q: 'How much has been raised so far?',
      a: `${raised} of the ${goal} goal has been raised so far (${fund.percent}%)${asOf ? `, as of ${asOf}` : ''}.`,
    },
    {
      q: 'Where does my donation go?',
      a: `The construction budget is ${goal}, with no salary costs. It covers construction, planners, site preparation, landscaping (trees, benches), memorial projects (sports, shirts, schools), electricity and water connections, payment processing and general expenses. The full breakdown is on the Ma’alot Dror page and in the donor portfolio.`,
    },
    {
      q: 'How can I donate?',
      a: 'There are two ways. A quick donation without a tax receipt: by bit, credit card, Google Pay or Apple Pay, in a few seconds with no sign-up, via the Grow payment system – this is our preferred way. A donation with a tax-recognized receipt: by credit card, bit or PayPal, through the IsraelGives fund; it takes about a minute.',
    },
    {
      q: 'Who is behind the project, and how can I get in touch?',
      a: 'The BeDarki Foundation in memory of Dror Altun, founded by his family and friends to commemorate his life and work. You can reach us on WhatsApp or by phone at +972-58-4987243, and by email at itzik@dror-altun.co.il. Address: 3 Hatamar St., P.O. Box 10, Tzurit 2010400, Israel.',
    },
  ]
}
