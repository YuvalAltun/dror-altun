import Link from 'next/link'

import { SiteShell } from '../../site/components/SiteShell'
import { href } from '../../site/i18n'
import { encodePath } from '../../site/urls'

export default function NotFound() {
  return (
    <SiteShell lang="he" altHref={href('home', 'en')}>
      <section className="container" style={{ padding: '96px 24px', textAlign: 'center' }}>
        <h1 className="h2">העמוד לא נמצא</h1>
        <p>ייתכן שהכתובת השתנתה.</p>
        <Link className="btn btn-gold" href={encodePath(href('home', 'he'))}>
          לעמוד הבית
        </Link>
      </section>
    </SiteShell>
  )
}
