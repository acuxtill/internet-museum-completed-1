import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Nanum_Gothic_Coding, VT323 } from 'next/font/google'
import Script from 'next/script'
import { CRTOverlay } from '@/components/crt-overlay'
import { DiscoveryToast } from '@/components/discovery-toast'
import { FxSync } from '@/components/fx-sync'
import { GlitchTransition } from '@/components/glitch-transition'
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '@/lib/site'
import './globals.css'

const vt323 = VT323({ weight: '400', subsets: ['latin'], variable: '--font-vt323', display: 'swap' })
const nanum = Nanum_Gothic_Coding({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-nanum', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    types: {
      'application/rss+xml': [{ url: '/rss.xml', title: SITE_TITLE }],
    },
  },
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48 64x64' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', type: 'image/png', sizes: '64x64' },
    ],
    shortcut: '/favicon.ico',
    apple: { url: '/apple-icon.png', sizes: '180x180' },
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#060706',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={`${vt323.variable} ${nanum.variable} bg-background`}>
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TXG9V8GW" />
        <meta name="naver-site-verification" content="09996bb9184e77fff63e1f48e5b5e5136fcea587" />
        <meta name="google-adsense-account" content="ca-pub-9727068237593187" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9727068237593187"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased">
        {/* 애드센스가 하이드레이션 전에 <head>에 스크립트를 끼워 넣어서, 인라인 스크립트를 head에 두면
            하이드레이션 불일치 오류가 난다. next/script로 하이드레이션 후에 실행한다. */}
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        {children}
        <CRTOverlay />
        <GlitchTransition />
        <DiscoveryToast />
        <FxSync />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
