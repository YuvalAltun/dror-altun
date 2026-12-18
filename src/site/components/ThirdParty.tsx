import Script from 'next/script'

import type { Lang } from '../../fields/shared'
import { PAGES } from '../i18n'
import { absoluteUrl } from '../urls'

const GA_ID = 'G-Y73KJTBGWE'

/** Google Analytics and the Vee accessibility widget (both loaded after the page is interactive). */
export function ThirdParty({ lang }: { lang: Lang }) {
  const vee = {
    sitekey: '25a769352219c80e328e7c4f284f85e6',
    position: lang === 'he' ? 'Right' : 'Left',
    container: '',
    icon: '',
    access: 'https://vee-crm.com',
    styles: {
      primary_color: '#177fab',
      secondary_color: '#b586ff',
      background_color: '#f6f6f6',
      primary_text_color: '#636363',
      headers_text_color: '#105675',
      primary_font_size: 14,
      slider_left_color: '#b586ff',
      slider_right_color: '#177fab',
      icon_vertical_position: 'top',
      icon_offset_top: 100,
      icon_offset_bottom: 0,
      highlight_focus_color: '#177fab',
      toggler_icon_color: '#ffffff',
    },
    links: { acc_policy: absoluteUrl(PAGES.accessibility[lang]), additional_link: 'https://vee.co.il/pricing/' },
    options: {
      open: false,
      aaa: false,
      hide_tablet: false,
      hide_mobile: false,
      button_size_tablet: 44,
      button_size_mobile: 34,
      position_tablet: lang === 'he' ? 'Right' : 'Left',
      position_mobile: lang === 'he' ? 'Right' : 'Left',
      icon_vertical_position_tablet: 'top',
      icon_vertical_position_mobile: 'top',
      icon_offset_top_tablet: 100,
      icon_offset_bottom_tablet: 0,
      icon_offset_top_mobile: 100,
      icon_offset_bottom_mobile: 0,
      keyboard_shortcut: true,
      hide_purchase_link: false,
      display_checkmark_icon: false,
      active_toggler_color: '#118f38',
    },
    exclude: [],
  }
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
      <Script id="vee-args" strategy="afterInteractive">{`window.args=${JSON.stringify(vee)};`}</Script>
      <Script src="https://vee-crm.com/js/" strategy="lazyOnload" crossOrigin="anonymous" />
    </>
  )
}
