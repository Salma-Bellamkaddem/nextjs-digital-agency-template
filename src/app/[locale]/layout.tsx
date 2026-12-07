import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Plus_Jakarta_Sans, Poppins, IBM_Plex_Sans_Arabic } from 'next/font/google'
import { AppRouterCacheProvider } from '@mui/material-nextjs/v13-appRouter'
import { NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'

import OrganizationSchema from '@/components/seo/OrganizationSchema'
import { AppContextProvider } from '@/contexts'
import MuiThemeProvider from '@/plugins/@mui/components/@mui-theme.provider'

import AppBar from '@/components/appbar/app-bar'
import Footer from '@/components/footer/footer'
import FloatingWhatsApp from '../_components/floating-whatsapp'
import FloatingLanguageSwitcher from '../_components/floating-language-switcher'
import { LayoutProps } from '../../../.next/types/app/[locale]/layout'
import MetaPixelPageView from '../_components/analytics/meta-pixel-page-view'

// Police principale latine
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
})

// Police Poppins (titres H1 et sections d'impact)
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

// Police principale arabe moderne
const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#B5377A',
}

// ── Métadonnées dynamiques multilingues (FR / AR / EN) ──
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Metadata.root' })
  const siteUrl = 'https://www.nexsetia.com'

  return {
    metadataBase: new URL(siteUrl),
    other: {
      'p:domain_verify': '949e187c0576e0d472ee31b5a7bfb274',
    },
  
    title: {
      default: t('titleDefault'),
      template: '%s | Nexsetia',
    },
    description: t('description'),
    applicationName: 'Nexsetia',
    authors: [{ name: 'Nexsetia', url: siteUrl }],
    creator: 'Nexsetia',
    publisher: 'Nexsetia',
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: {
        fr: `${siteUrl}/fr`,
        ar: `${siteUrl}/ar`,
        en: `${siteUrl}/en`,
        'x-default': `${siteUrl}/fr`,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-video-preview': -1,
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: 'website',
      siteName: 'Nexsetia',
      title: t('ogTitle'),
      description: t('description'),
      url: `${siteUrl}/${locale}`,
      images: [
        {
          url: '/logo.webp',
          width: 1200,
          height: 630,
          alt: 'Nexsetia Digital Agency',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('ogTitle'),
      description: t('description'),
      images: ['/logo.webp'],
    },
    icons: {
      icon: [
        { url: '/apple-touch-icon.png?v=2', type: 'image/png' },
        { url: '/favicon-96x96.png?v=2', sizes: '96x96', type: 'image/png' },
      ],
      apple: [{ url: '/apple-touch-icon.png?v=2' }],
      shortcut: '/apple-touch-icon.png?v=2',
    },
    manifest: '/site.webmanifest',
  }
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

async function getMessagesForLocale(locale: string) {
  try {
    const messages = (await import(`../../../messages/${locale}.json`)).default
    return messages
  } catch (error) {
    console.error(`❌ ERROR loading messages/${locale}.json`, error)
    throw error
  }
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params
  const isValidLocale = routing.locales.includes(locale as (typeof routing.locales)[number])

  if (!isValidLocale) {
    notFound()
  }

  setRequestLocale(locale)
  const messages = await getMessagesForLocale(locale)
  const direction = locale === 'ar' ? 'rtl' : 'ltr'

  return (
    <html lang={locale} dir={direction} suppressHydrationWarning>
      <head>
        {/* Google Tag Manager */}
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-WV3CHXMB');
            `,
          }}
        />
        {/* Meta Pixel */}
<Script
  id="meta-pixel"
  strategy="afterInteractive"
  dangerouslySetInnerHTML={{
    __html: `
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){
      n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)
      }(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');

  fbq('init', process.env.NEXT_PUBLIC_META_PIXEL_ID!);
      fbq('track' , 'PageView');
    `,
  }}
/>
      </head>

      <body
        className={`${plusJakartaSans.variable} ${poppins.variable} ${ibmPlexArabic.variable}`}
        style={{
          overflowX: 'hidden',
          width: '100%',
          maxWidth: '100vw',
          fontFamily:
            locale === 'ar'
              ? 'var(--font-arabic), "IBM Plex Sans Arabic", sans-serif'
              : 'var(--font-plus-jakarta-sans), sans-serif',
        }}
        suppressHydrationWarning
      >
        {/* Meta Pixel Noscript */}
<noscript>
  <img
    height="1"
    width="1"
    style={{ display: 'none' }}
    src="https://www.facebook.com/tr?id=1892915985464618&ev=PageView&noscript=1"
    alt=""
  />
</noscript>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WV3CHXMB"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        <NextIntlClientProvider locale={locale} messages={messages}>

<MetaPixelPageView />
          <AppRouterCacheProvider options={{ key: 'css' }}>
            <AppContextProvider>
              <MuiThemeProvider>
                <AppBar />
                <main>{children}</main>
                <Footer />
                <FloatingWhatsApp />
                <FloatingLanguageSwitcher />
              </MuiThemeProvider>
            </AppContextProvider>
          </AppRouterCacheProvider>
          <OrganizationSchema locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}