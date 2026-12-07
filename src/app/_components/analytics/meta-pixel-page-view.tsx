'use client'

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

export default function MetaPixelPageView() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (typeof window.fbq !== 'function') return

    const query = searchParams.toString()
    const url = query ? `${pathname}?${query}` : pathname

    window.fbq('track', 'PageView', {
      page_path: url,
    })
  }, [pathname, searchParams])

  return null
}