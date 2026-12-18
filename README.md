# בדרכי – אתר ההנצחה לדרור אלטון ז״ל

The memorial website for Dror Altun, migrated from WordPress to **Next.js 16 + Payload CMS 3**,
hosted on **Vercel** (Neon Postgres for content, Vercel Blob for media).

- Site: Hebrew (RTL) at `/`, English at `/en/…`, with the original WordPress URLs kept as-is.
- Admin panel: **`/admin`**

## ניהול האתר (Admin)

| מה רוצים לעשות | איפה |
| --- | --- |
| להוסיף עדכון ל"מה חדש" | **מה חדש → יצירה חדשה**. בוחרים שפה, כותבים, מוסיפים תמונה ראשית ולוחצים **פרסום**. העדכון מופיע אוטומטית בעמוד הבית ובעמוד "מה חדש". |
| להוסיף סיפור ("משפחה וחברים מספרים") | **סיפורים → יצירה חדשה**. |
| לעדכן את סכום הגיוס | **נתוני גיוס** – משנים "נאסף עד כה" ו/או "יעד" ושומרים. מד ההתקדמות מתעדכן בכל העמודים ובשתי השפות. |
| להעלות תמונות / סרטונים / PDF | **מדיה**. את כתובת הקובץ אפשר להעתיק ולהדביק בעמודים. |
| לשנות טקסט בעמוד | **עמודים** → בוחרים עמוד → לשונית "תוכן העמוד (HTML)". מחפשים את הטקסט (Ctrl+F בתוך העורך) ומשנים בזהירות. אפשר לשמור כטיוטה ולצפות לפני פרסום. |
| הפניית כתובת ישנה | **הפניות** |
| Google Analytics / רכיב הנגישות | **הגדרות אתר → קוד באתר** |
| להוסיף מנהל/ת | **משתמשים → יצירה חדשה** |

ממשק הניהול בעברית כברירת מחדל (אפשר להחליף לאנגלית בהגדרות החשבון).

## Development

Requires Node 26 (`nvm use`) and Docker (local Postgres).

```bash
docker run -d --name dror-pg -e POSTGRES_PASSWORD=dror -e POSTGRES_DB=dror -p 54329:5432 postgres:17-alpine
cp .env.example .env   # set DATABASE_URL=postgres://postgres:dror@127.0.0.1:54329/dror and PAYLOAD_SECRET
npm install
npm run dev            # http://localhost:3000, admin at /admin
```

Locally the database schema is pushed automatically. In production the schema is managed by
migrations (`src/migrations`) that run during the Vercel build (`npm run ci`). After changing
collections/fields, run `npm run migrate:create -- <name>` and commit the generated files (the script enables the
Blob plugin with a placeholder token, because the plugin adds columns to `media`).

### Importing from WordPress

`wp-backup/` (not committed) holds the WordPress export: `wordpress-export.xml`, the REST API
JSON (`json/`), every media file (`media/`) and the rendered HTML of each page (`html/`).

```bash
npm run import:wp      # idempotent – safe to re-run
```

Point `DATABASE_URL` / `BLOB_READ_WRITE_TOKEN` at production (e.g. `vercel env pull`) to import there.

### How the migration works

- **Pages** – the live pages were hand-built HTML inside WordPress. Each page's HTML and its scripts
  are stored as-is in Payload (`html`, `js` fields) and rendered unchanged, so the design is identical.
- **News & stories** – converted to rich text (Lexical), with images/videos as media-library uploads.
- **`/wp-json/wp/v2/…`** – a small read-only WordPress-compatible API answers the page scripts that
  load latest news, the stories grid and the fundraising figures.
- **`/wp-content/uploads/…`** – old media URLs redirect to the file in the media library.
- **Redirects** – the archived `/v1/` pages and other retired URLs redirect to their current pages.
