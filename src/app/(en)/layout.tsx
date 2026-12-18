import React from 'react'

import { InjectCode } from '../../components/RunScript'
import { getSiteSettings } from '../../lib/content'
import '../site.css'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings()
  return (
    <html lang="en-GB" dir="ltr">
      <body>
        <InjectCode html={settings.headCode} target="head" />
        <InjectCode html={settings.bodyCode} target="body" />
        {children}
      </body>
    </html>
  )
}
