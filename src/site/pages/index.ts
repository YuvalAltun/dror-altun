import type { PageKey } from '../i18n'
import * as Home from './Home'
import * as OurDror from './OurDror'
import * as MemorialSite from './MemorialSite'
import * as Stories from './Stories'
import * as News from './News'
import * as Foundation from './Foundation'
import * as DonorPortfolio from './DonorPortfolio'
import * as Donate from './Donate'
import * as Accessibility from './Accessibility'
import * as Privacy from './Privacy'
import type { PageModule } from './types'

/** Fixed pages of the site, by key (addresses are in ../i18n.ts PAGES). */
export const PAGE_MODULES: Record<PageKey, PageModule> = {
  home: Home,
  ourDror: OurDror,
  memorialSite: MemorialSite,
  stories: Stories,
  news: News,
  foundation: Foundation,
  donorPortfolio: DonorPortfolio,
  donate: Donate,
  accessibility: Accessibility,
  privacy: Privacy,
}
