import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Nanum_Gothic_Coding, VT323 } from 'next/font/google'
import { CRTOverlay } from '@/components/crt-overlay'
import { DiscoveryToast } from '@/components/discovery-toast'
import { FxSync } from '@/components/fx-sync'
import { GlitchTransition } from '@/components/glitch-transition'
import './globals.css'

const vt323 = VT323({ weight: '400', subsets: ['latin'], variable: '--font-vt323', display: 'swap' })
const nanum = Nanum_Gothic_Coding({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-nanum', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://internetmuseum.kr'),
  title: '404: INTERNET NOT FOUND — 사라진 인터넷 박물관',
  description:
    '인터넷은 사라지지 않았지만, 우리가 사용하던 인터넷은 사라졌다. 개인 홈페이지, 채팅방, 블로그, 플래시 게임, MP3까지 — 2000년대 인터넷을 직접 체험하는 인터랙티브 박물관.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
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
        <meta name="naver-site-verification" content="09996bb9184e77fff63e1f48e5b5e5136fcea587" />
      </head>
      <body className="antialiased">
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
