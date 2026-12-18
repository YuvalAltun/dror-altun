import Link from 'next/link'

import { SiteShell } from '../../site/components/SiteShell'
import { href } from '../../site/i18n'
import { encodePath } from '../../site/urls'

export default function NotFound() {
  return (
    <SiteShell lang="en" altHref={href('home', 'he')}>
      <section className="container" style={{ padding: '96px 24px', textAlign: 'center' }}>
        <h1 className="h2">Page not found</h1>
        <p>The address may have changed.</p>
        <Link className="btn btn-gold" href={encodePath(href('home', 'en'))}>
          To the home page
        </Link>
      </section>
    </SiteShell>
  )
}
