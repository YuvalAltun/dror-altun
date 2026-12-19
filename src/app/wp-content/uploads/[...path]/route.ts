/**
 * Media addresses of the previous site (/wp-content/uploads/2025/05/photo-1024x683.jpg) redirect
 * to the same file in the media library, so links shared elsewhere keep working.
 */
import { NextResponse, type NextRequest } from 'next/server'

import { safeDecode } from '../../../../fields/shared'
import { getClient } from '../../../../site/data'

export async function GET(req: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params
  const oldPath = path.map(safeDecode).join('/')
  // Size variants: name-1024x683.jpg, name-scaled.jpg, name-e1780243020804.png
  const original = oldPath.replace(/-(\d+x\d+|scaled|e\d{10,})(?=\.[a-z0-9]+$)/i, '')
  const payload = await getClient()
  for (const candidate of [oldPath, original]) {
    const res = await payload.find({ collection: 'media', where: { legacyPath: { equals: candidate } }, limit: 1, depth: 0 })
    const url = res.docs[0]?.url
    if (url) return NextResponse.redirect(new URL(url, req.nextUrl.origin), 308)
  }
  return new NextResponse('Not found', { status: 404 })
}
