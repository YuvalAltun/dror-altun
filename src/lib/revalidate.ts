/**
 * Purge Next.js cache after content changes in the admin. Safe to call outside a
 * Next.js request (e.g. from the import script), where it is a no-op.
 */
export async function revalidateSite(paths: (string | null | undefined)[] = []) {
  try {
    const { revalidatePath, revalidateTag } = await import('next/cache')
    for (const p of paths) if (p) revalidatePath(p)
    revalidateTag('site', 'max')
  } catch {
    // Not running inside Next.js (CLI / scripts) – nothing to revalidate.
  }
}
