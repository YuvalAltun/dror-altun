import type { Viewport } from 'next'
import type React from 'react'

import { A11Y_BOOT, AccessibilityMenu } from '../../site/components/AccessibilityMenu'
import { ThirdParty } from '../../site/components/ThirdParty'
import { fontVariables } from '../../site/fonts'
import '../../site/styles/site.css'
import '../../site/styles/a11y.css'

export const viewport: Viewport = { themeColor: '#1f3a26' }

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: A11Y_BOOT }} />
      </head>
      <body>
        {children}
        <AccessibilityMenu lang="en" statementHref={encodeURI('/en/accessibility-statement/')} />
        <ThirdParty />
      </body>
    </html>
  )
}
