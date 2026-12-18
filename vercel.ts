import type { VercelConfig } from '@vercel/config/v1'

export const config: VercelConfig = {
  framework: 'nextjs',
  // Apply pending database migrations before building.
  buildCommand: 'npm run ci',
}
