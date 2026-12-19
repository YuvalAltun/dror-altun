import type { Viewport } from 'next'
import type React from 'react'

import { A11Y_BOOT, AccessibilityMenu } from '../../site/components/AccessibilityMenu'
import { ThirdParty } from '../../site/components/ThirdParty'
import { fontVariables } from '../../site/fonts'
import '../../site/styles/site.css'
import '../../site/styles/a11y.css'

export const viewport: Viewport = { themeColor: '#1f3a26' }

export default function HebrewLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he-IL" dir="rtl" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: A11Y_BOOT }} />
      </head>
      <body>
        {children}
        <AccessibilityMenu lang="he" statementHref={encodeURI('/הצהרת-נגישות/')} />
        <ThirdParty />
      </body>
    </html>
  )
}
