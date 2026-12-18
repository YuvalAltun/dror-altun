import type { Metadata } from 'next'

import { SiteRoute, siteMetadata, toPath } from '../../../../components/SiteRoute'

type Props = { params: Promise<{ path?: string[] }> }

export const revalidate = 3600
export const generateStaticParams = async () => []

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path } = await params
  return siteMetadata(toPath('en', path))
}

export default async function Page({ params }: Props) {
  const { path } = await params
  return <SiteRoute path={toPath('en', path)} lang="en" />
}
