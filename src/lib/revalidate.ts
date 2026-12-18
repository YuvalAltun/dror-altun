/**
 * Purge the cached site after content changes in the admin. The site is small and a news
 * item, story or photo can appear on several pages (home, lists, sitemap), so everything is
 * revalidated. Safe to call outside Next.js (import script), where it is a no-op.
 */
export async function revalidateSite() {
  try {
    const { revalidatePath } = await import('next/cache')
    revalidatePath('/', 'layout')
    revalidatePath('/en', 'layout')
    revalidatePath('/sitemap.xml')
  } catch {
    // Not running inside Next.js (CLI / scripts) – nothing to revalidate.
  }
}
