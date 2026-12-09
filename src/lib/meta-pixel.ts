'use client'

export type MetaPixelFunction = {
  (...args: unknown[]): void
  callMethod?: (...args: unknown[])   => void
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

export const trackLead = (): void => {
  if (typeof window !== 'undefined') {
    window.fbq?.('track', 'Lead')
  }
}

export const trackContact = (): void => {
  if (typeof window !== 'undefined') {
    window.fbq?.('track', 'Contact')
  }
}

export const trackRegistration = (): void => {
  if (typeof window !== 'undefined') {
    window.fbq?.('track', 'CompleteRegistration')
  }
}