'use client'

import { useEffect } from 'react'

/**
 * Runs page JavaScript (stored in the CMS) once after the page HTML is in the DOM.
 * The scripts are the original self-contained IIFEs from the WordPress pages.
 */
export function RunScript({ code }: { code?: string | null }) {
  useEffect(() => {
    if (!code) return
    const el = document.createElement('script')
    el.text = code
    document.body.appendChild(el)
    return () => {
      el.remove()
    }
  }, [code])
  return null
}

/**
 * Injects an HTML snippet (e.g. analytics or the accessibility widget) and makes any
 * <script> tags inside it execute, the way WordPress "custom code" snippets did.
 */
export function InjectCode({ html, target }: { html?: string | null; target: 'head' | 'body' }) {
  useEffect(() => {
    if (!html) return
    const tpl = document.createElement('template')
    tpl.innerHTML = html
    const parent = target === 'head' ? document.head : document.body
    const frag = document.createDocumentFragment()
    const added: Node[] = []
    for (const node of Array.from(tpl.content.childNodes)) {
      let n: Node = node
      if (node instanceof HTMLScriptElement) {
        const s = document.createElement('script')
        for (const a of Array.from(node.attributes)) s.setAttribute(a.name, a.value)
        s.text = node.text
        n = s
      }
      frag.appendChild(n)
      added.push(n)
    }
    if (target === 'body') parent.insertBefore(frag, parent.firstChild)
    else parent.appendChild(frag)
    return () => added.forEach((n) => n.parentNode?.removeChild(n))
  }, [html, target])
  return null
}
