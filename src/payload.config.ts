import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { en } from '@payloadcms/translations/languages/en'
import { he } from '@payloadcms/translations/languages/he'
import { createHash } from 'crypto'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Gallery } from './collections/Gallery'
import { Media } from './collections/Media'
import { Posts, Stories } from './collections/Posts'
import { Redirects } from './collections/Redirects'
import { Users } from './collections/Users'
import { Fundraising } from './globals/Fundraising'

/**
 * PAYLOAD_SECRET if set; otherwise derived from the database connection string that the
 * Neon integration provides (it is itself secret), so no extra secret has to be managed.
 * Changing the database password therefore signs out admin sessions.
 */
function payloadSecret(): string {
  if (process.env.PAYLOAD_SECRET) return process.env.PAYLOAD_SECRET
  const db = process.env.DATABASE_URL || process.env.POSTGRES_URL
  return db ? createHash('sha256').update(`payload-secret:${db}`).digest('hex') : ''
}

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' – ניהול בדרכי',
    },
  },
  i18n: {
    supportedLanguages: { he, en },
    fallbackLanguage: 'he',
  },
  collections: [Posts, Stories, Gallery, Media, Redirects, Users],
  globals: [Fundraising],
  // Every content item has Hebrew and English versions side by side (locale switcher in the admin).
  localization: {
    locales: [
      { code: 'he', label: 'עברית', rtl: true },
      { code: 'en', label: 'English' },
    ],
    defaultLocale: 'he',
    // An item appears only in languages where it was written (see SHOWN_IN_LANGUAGE).
    fallback: false,
  },
  editor: lexicalEditor(),
  secret: payloadSecret(),
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || process.env.POSTGRES_URL || '',
    },
    // Schema changes go through migrations in production (see README).
    push: process.env.NODE_ENV !== 'production',
  }),
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      // Serve files straight from the public Blob URL instead of proxying through Payload.
      collections: { media: { disablePayloadAccessControl: true } },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      // Upload straight from the browser to Blob: avoids the 4.5MB function body limit (videos).
      clientUploads: true,
    }),
  ],
})
