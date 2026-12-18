# בדרכי – אתר ההנצחה לדרור אלטון ז״ל

The memorial website for Dror Altun: **Next.js 16** (App Router) with **Payload CMS 3** as the admin
panel, hosted on **Vercel** (Neon Postgres for content, Vercel Blob for uploaded media).

- Site: Hebrew (RTL) at `/`, English at `/en/…`. The original WordPress URLs are kept.
- Admin panel: **`/admin`**

## מדריך למנהלי האתר

בממשק הניהול מעלים **תוכן חדש** לשלושה מקומות: "מה חדש", "משפחה וחברים מספרים" והגלריה.
שאר העמודים (דרורי שלנו, מעלות דרור, העמותה וכו׳) הם חלק מקוד האתר – לשינויי טקסט בהם פונים למפתח.

כל פריט נכתב פעם אחת, עם **שתי לשוניות שפה** (עברית / English) בראש העמוד:

- כותבים קודם בעברית ולוחצים **פרסום**.
- עוברים ללשונית **English**, ממלאים כותרת ותוכן באנגלית ומפרסמים שוב.
- פריט בלי כותרת באנגלית פשוט לא יופיע באתר האנגלי. זה בסדר – אפשר להוסיף תרגום מאוחר יותר.
- **שמירת טיוטה** שומרת בלי לפרסם. אחרי פרסום האתר מתעדכן תוך שניות.

| מה רוצים לעשות | איפה בממשק |
| --- | --- |
| עדכון חדש ל"מה חדש" | **תוכן → מה חדש → יצירה חדשה**. כותרת, תקציר קצר (מוצג ברשימה ובשיתוף ברשתות), תוכן, תמונה ונושא. **"עדכון מרכזי"** מציג אותו ראשון בעמוד. שלושת העדכונים האחרונים מופיעים גם בעמוד הבית. |
| סיפור חדש ל"משפחה וחברים מספרים" | **תוכן → משפחה וחברים מספרים → יצירה חדשה**. כותרת, מי מספר/ת, הקשר לדרור, תוכן וקבוצה (משפחה / יחידה וצבא / חברים). **"ציטוט נבחר"** מציג את הסיפור ככרטיס ציטוט; עם **"להציג בעמוד הבית"** הוא מופיע גם בעמוד הבית. |
| תמונה לגלריה | **תוכן → גלריה → יצירה חדשה**. מעלים תמונה, כותבים כיתוב ובוחרים קטגוריה. את הסדר משנים בגרירה ברשימה. **"בעמוד הבית"** מוסיף אותה לרצועת התמונות בעמוד הבית. |
| תמונה / סרטון בתוך עדכון או סיפור | בעורך התוכן: **+** או `/` ← **Upload**. כדאי למלא "טקסט חלופי" לתמונה (לנגישות). |
| לעדכן את סכום הגיוס | **תוכן → נתוני גיוס**. משנים "נאסף עד כה" ושומרים – מד ההתקדמות מתעדכן בכל העמודים ובשתי השפות, והתאריך מתעדכן לבד. |
| הפניה מכתובת ישנה | **הגדרות → הפניות** |
| להוסיף מנהל/ת | **הגדרות → משתמשים → יצירה חדשה** |

## Development

Requires Node 26 (`nvm use`) and Docker (local Postgres).

```bash
docker run -d --name dror-pg -e POSTGRES_PASSWORD=dror -e POSTGRES_DB=dror -p 54329:5432 postgres:17-alpine
cp .env.example .env   # DATABASE_URL=postgres://postgres:dror@127.0.0.1:54329/dror
npm install
npm run dev            # http://localhost:3000, admin at /admin
npm run import:wp      # fill the local database from wp-backup/ (idempotent)
```

Checks: `npm run typecheck`, `npm run lint`.

### Layout

| Path | What |
| --- | --- |
| `src/app/(he)/[[...path]]`, `src/app/(en)/en/[[...path]]` | One catch-all route per language (separate root layouts for `dir`/`lang`). Statically generated; revalidated when content changes in the admin. |
| `src/site/router.tsx` | Resolves a path to a fixed page, a news item (`/YYYY/MM/DD/slug/`), a story (`/stories/slug/`) or a redirect; builds metadata and JSON-LD. |
| `src/site/pages/` | The fixed pages as React components, each with its he/en text and `meta`. |
| `src/site/components/` | Header, footer, mobile menu, gallery lightbox, filters, fundraising meter, rich text. |
| `src/site/data.ts` | All content queries (Payload Local API, server-only). |
| `src/site/i18n.ts`, `urls.ts`, `seo.tsx`, `categories.ts` | Page paths per language, shared strings and links, URL helpers, metadata/JSON-LD. |
| `src/collections/`, `src/globals/` | Admin content model: news (`posts`), `stories`, `gallery`, `media`, `redirects`, `users`; `fundraising`. |
| `scripts/import-wp.ts` | One-off WordPress import (media, news, stories, gallery, fundraising, redirects). |
| `public/images/` | Design images used by the fixed pages (served through `next/image`). |

**Content model:** news and stories are localized (`he` default, `en`, no fallback). An item appears
in a language when it has a title in that language. If the English content is empty, the English
page shows the Hebrew text with a note.

**SEO:** canonical + `hreflang` alternates on every page, Open Graph/Twitter cards, JSON-LD
(NGO, WebSite, Person, NewsArticle/Article, BreadcrumbList), `sitemap.xml` with alternates,
`robots.txt` (search and AI crawlers allowed) and `llms.txt`.

### Database migrations

Locally the schema is pushed automatically. In production it is managed by migrations in
`src/migrations`, which run during the Vercel build (`npm run ci` = `payload migrate && next build`).
After changing collections or fields:

```bash
npm run migrate:create -- <name>   # commit the generated files
```

(The script sets a placeholder Blob token, because the Blob plugin adds columns to `media`.)

> **Note:** Preview deployments use the production database, so pushing *any* branch runs its
> migrations against production.
