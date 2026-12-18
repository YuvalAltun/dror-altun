import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { RichText as LexicalRichText, type JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import Image from 'next/image'

import type { Media } from '../../payload-types'
import { mediaUrl } from '../urls'

/** Uploaded media inside news and stories: responsive images, native video player, file links. */
const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  upload: ({ node }) => {
    const m = node.value as Media | number
    if (!m || typeof m !== 'object' || !m.url) return null
    const src = mediaUrl(m.url)
    if (m.mimeType?.startsWith('video/')) {
      return (
        <figure>
          <video controls preload="metadata" playsInline src={src} />
        </figure>
      )
    }
    if (m.mimeType?.startsWith('image/') && m.width && m.height) {
      return (
        <figure>
          <Image src={src} alt={m.alt ?? ''} width={m.width} height={m.height} sizes="(max-width: 820px) 100vw, 720px" />
        </figure>
      )
    }
    return (
      <p>
        <a href={src} target="_blank" rel="noopener">
          {m.filename ?? src}
        </a>
      </p>
    )
  },
})

export function RichText({ data, className }: { data: SerializedEditorState | null | undefined; className?: string }) {
  if (!data) return null
  return <LexicalRichText data={data} converters={converters} className={className} disableContainer={false} />
}
