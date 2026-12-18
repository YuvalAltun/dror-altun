import type { Metadata } from 'next'

import { SiteRoute, routeMetadata, staticSegments } from '../../../../site/router'

type Props = { params: Promise<{ path?: string[] }> }

// Pages are rendered at build time and re-rendered when content changes in the admin
// (see src/lib/revalidate.ts); the hourly revalidation is only a safety net.
export const revalidate = 3600
export const generateStaticParams = () => staticSegments('en')

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return routeMetadata('en', (await params).path)
}

export default async function Page({ params }: Props) {
  return <SiteRoute lang="en" segments={(await params).path} />
}
