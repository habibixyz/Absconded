'use client'

import Script from 'next/script'
import { usePathname } from 'next/navigation'

const EXCLUDED_PATHS = new Set(['/privacy', '/terms'])

export default function AdSenseScript() {
  const pathname = usePathname() || '/'
  if (EXCLUDED_PATHS.has(pathname)) return null

  return (
    <Script
      id="adsense-init"
      strategy="afterInteractive"
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3875311247701868"
      crossOrigin="anonymous"
    />
  )
}
