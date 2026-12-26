'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Script from 'next/script'

const GA_TRACKING_ID = 'G-BYJH6LDG8H'

export default function Analytics() {
  const pathname = usePathname()

  // Runs on load and on every client-side navigation.
  useEffect(() => {
    window.dataLayer = window.dataLayer || []
    window.gtag =
      window.gtag ||
      function gtag() {
        // gtag.js only understands the `arguments` object, not an array.
        window.dataLayer.push(arguments)
      }
    if (!window.gtagStarted) {
      window.gtagStarted = true
      window.gtag('js', new Date())
    }
    window.gtag('config', GA_TRACKING_ID, { page_path: pathname })
  }, [pathname])

  return (
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
      strategy="afterInteractive"
    />
  )
}
