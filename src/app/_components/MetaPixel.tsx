'use client'

import { Suspense, useEffect, useRef } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

export type MetaPixelFunction = {
  (...args: unknown[]): void
  callMethod?: (...args: unknown[]) => void
  queue?: unknown[][]
  push?: MetaPixelFunction
  loaded?: boolean
  version?: string
}

declare global {
  interface Window {
    fbq?: MetaPixelFunction
    _fbq?: MetaPixelFunction
  }
}

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID

function PixelTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const isFirstRender = useRef(true)

  // 1. Initialisation unique du Pixel
  useEffect(() => {
    if (!PIXEL_ID) {
      console.warn('Meta Pixel ID is missing')
      return
    }

    if (window.fbq) return

    const fbq: MetaPixelFunction = (...args: unknown[]) => {
      if (fbq.callMethod) {
        fbq.callMethod(...args)
      } else {
        fbq.queue?.push(args)
      }
    }

    fbq.push = fbq
    fbq.loaded = true
    fbq.version = '2.0'
    fbq.queue = []

    window.fbq = fbq
    window._fbq = fbq

    fbq('init', PIXEL_ID)

    const script = document.createElement('script')
    script.async = true
    script.src = 'https://connect.facebook.net/en_US/fbevents.js'
    script.onerror = () => {
      console.error('Meta Pixel script failed to load (adblocker or network error)')
    }

    document.head.appendChild(script)
  }, [])

  // 2. Suivi des PageView (initial + changements de route Next.js)
  useEffect(() => {
    if (!PIXEL_ID || !window.fbq) return

    if (isFirstRender.current) {
      isFirstRender.current = false
      window.fbq('track', 'PageView')
      return
    }

    const query = searchParams?.toString()
    const url = query ? `${pathname}?${query}` : pathname

    window.fbq('track', 'PageView', {
      page_path: url,
    })
  }, [pathname, searchParams])

  return null
}

export default function MetaPixel() {
  return (
    <Suspense fallback={null}>
      <PixelTracker />
    </Suspense>
  )
}