/* Line icons used across the site (decorative: always aria-hidden; label the link instead). */

type P = { size?: number }

const line = (size: number, width = 1.8) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: width,
  'aria-hidden': true as const,
  focusable: false as const,
})

export const InstagramIcon = ({ size = 22 }: P) => (
  <svg {...line(size)}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
  </svg>
)

export const FacebookIcon = ({ size = 22 }: P) => (
  <svg {...line(size)}>
    <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />
  </svg>
)

export const WhatsAppIcon = ({ size = 22 }: P) => (
  <svg {...line(size)}>
    <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
    <path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1.2-1.2 2 1-.4 1.7c-3.6.3-8-4-7.7-7.7L10.3 7l1 2z" />
  </svg>
)

export const MailIcon = ({ size = 22 }: P) => (
  <svg {...line(size)}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
)

export const MusicIcon = ({ size = 22 }: P) => (
  <svg {...line(size)}>
    <path d="M9 18V5l11-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="17" cy="16" r="3" />
  </svg>
)

export const PlayIcon = ({ size = 22 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable={false}>
    <path d="M8 5v14l11-7z" />
  </svg>
)

export const ChevronDownIcon = ({ size = 20 }: P) => (
  <svg {...line(size, 2.2)}>
    <path d="M6 9l6 6 6-6" />
  </svg>
)

export const ChevronUpIcon = ({ size = 20 }: P) => (
  <svg {...line(size, 2.4)} strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 14l6-6 6 6" />
  </svg>
)

export const MenuIcon = ({ size = 22 }: P) => (
  <svg {...line(size, 2.4)} strokeLinecap="round">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)

export const CloseIcon = ({ size = 20 }: P) => (
  <svg {...line(size, 2.4)} strokeLinecap="round">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)
