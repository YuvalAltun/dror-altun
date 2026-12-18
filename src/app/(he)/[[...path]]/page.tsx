import type { Metadata } from 'next'

import { SiteRoute, siteMetadata, toPath } from '../../../components/SiteRoute'

type Props = { params: Promise<{ path?: string[] }> }

export const revalidate = 3600
export const generateStaticParams = async () => []

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path } = await params
  return siteMetadata(toPath('', path))
}

export default async function Page({ params }: Props) {
  const { path } = await params
  return <SiteRoute path={toPath('', path)} lang="he" />
}
