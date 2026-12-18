import type { Viewport } from 'next'
import type React from 'react'

import { ThirdParty } from '../../site/components/ThirdParty'
import { fontVariables } from '../../site/fonts'
import '../../site/styles/site.css'

export const viewport: Viewport = { themeColor: '#1f3a26' }

export default function HebrewLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he-IL" dir="rtl" className={fontVariables}>
      <body>
        {children}
        <ThirdParty lang="he" />
      </body>
    </html>
  )
}
