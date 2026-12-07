'use client'

import { Suspense, useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

function PixelTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.fbq !== 'function') return

    const query = searchParams?.toString()
    const url = query ? `${pathname}?${query}` : pathname

    window.fbq('track', 'PageView', {
      page_path: url,
    })
  }, [pathname, searchParams])

  return null
}

export default function MetaPixelPageView() {
  return (
    <Suspense fallback={null}>
      <PixelTracker />
    </Suspense>
  )
}