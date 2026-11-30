'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Archive, ArrowLeft, ArrowUp, Clock, Globe, Home, Sparkles, Zap, ZapOff } from 'lucide-react'
import { useArchive } from '@/lib/archive-store'
import { FAMILY_SITES } from '@/lib/data/family-sites'
import { useGlitchNavigate } from '@/lib/glitch'
import { usePersistentStore } from '@/lib/persistent-store'
import { settingsStore } from '@/lib/stores'
import { cn } from '@/lib/utils'

const HOST = 'http://www.internet-museum.co.kr'

type BrowserShellProps = {
  title: string
  children: ReactNode
  contentClassName?: string
}

const TOOLBAR_LINKS = [
  { href: '/village', label: '마을', icon: Home },
  { href: '/timeline', label: '타임라인', icon: Clock },
  { href: '/archive', label: '아카이브', icon: Archive },
  { href: '/memory', label: '기억', icon: Sparkles },
]

export function BrowserShell({ title, children, contentClassName }: BrowserShellProps) {
  const pathname = usePathname()
  const router = useRouter()
  const navigate = useGlitchNavigate()
  const { count, total } = useArchive()
  const [settings, setSettings] = usePersistentStore(settingsStore)
  const [address, setAddress] = useState(`${HOST}${pathname}`)
  const [showTop, setShowTop] = useState(false)

  // 긴 페이지에서 한참 내려가면 '맨 위로' 버튼을 띄운다 (휴대폰에서 특히 유용)
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight * 1.2)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setAddress(`${HOST}${pathname}`)
  }, [pathname])

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    const raw = address.trim().replace(/^https?:\/\/[^/]+/i, '')
    const path = raw.startsWith('/') ? raw : `/${raw}`
    navigate(path || '/village')
  }

  const goBack = () => {
    if (window.history.length > 1) router.back()
    else router.push('/village')
  }

  return (
    <div className="min-h-dvh bg-background bg-grid px-2 py-2 sm:px-4 sm:py-6">
      <div className="mx-auto flex min-h-[calc(100dvh-1rem)] max-w-6xl flex-col border-2 border-[#2b322d] bg-crt sm:min-h-[calc(100dvh-3rem)] sm:border-[6px] sm:border-[#181b19] sm:outline sm:outline-2 sm:outline-[#2b322d]">
        <header className="border-b-2 border-[#2b322d]">
          <div className="flex items-center justify-between gap-2 bg-black px-3 py-1.5 font-pixel text-lg text-phosphor">
            <p className="flex min-w-0 items-center gap-2 truncate">
              <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">404 Explorer — {title}</span>
            </p>
            <button
              type="button"
              onClick={() => setSettings({ fx: !settings.fx })}
              aria-pressed={settings.fx}
              className="grid h-8 w-8 shrink-0 place-items-center text-foreground/80 hover:text-warn sm:hidden"
            >
              {settings.fx ? <Zap className="h-4 w-4" aria-hidden="true" /> : <ZapOff className="h-4 w-4" aria-hidden="true" />}
              <span className="sr-only">화면 효과 {settings.fx ? '끄기' : '켜기'}</span>
            </button>
            <p className="hidden shrink-0 text-foreground/60 sm:block">
              ARCHIVE{' '}
              <span className="text-phosphor">
                {String(count).padStart(2, '0')}/{total}
              </span>
            </p>
          </div>

          <nav aria-label="브라우저 도구 모음" className="flex flex-wrap items-center gap-0.5 bg-crt-2 px-1.5 py-1.5 sm:gap-1 sm:px-2">
            <button
              type="button"
              onClick={goBack}
              className="flex min-h-10 min-w-8 items-center justify-center gap-1 whitespace-nowrap border border-transparent px-1 font-pixel text-base text-foreground/90 hover:border-phosphor hover:text-phosphor min-[380px]:px-1.5 sm:gap-1.5 sm:px-2 sm:text-lg"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only min-[380px]:not-sr-only">뒤로</span>
            </button>
            {TOOLBAR_LINKS.map(({ href, label, icon: Icon }) => {
              const current = pathname === href
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={current ? 'page' : undefined}
                  className={cn(
                    'flex min-h-10 items-center gap-1 whitespace-nowrap border px-1 font-pixel text-base min-[380px]:px-1.5 sm:gap-1.5 sm:px-2 sm:text-lg',
                    current
                      ? 'border-phosphor text-phosphor'
                      : 'border-transparent text-foreground/90 hover:border-phosphor hover:text-phosphor',
                  )}
                >
                  <Icon className="hidden h-4 w-4 sm:block" aria-hidden="true" />
                  <span>{label}</span>
                  {href === '/archive' && (
                    <span className="text-sm text-phosphor sm:hidden">
                      <span className="sr-only">발견한 기록 </span>
                      {count}
                    </span>
                  )}
                </Link>
              )
            })}
            <button
              type="button"
              onClick={() => setSettings({ fx: !settings.fx })}
              aria-pressed={settings.fx}
              className="ml-auto hidden min-h-10 items-center gap-1.5 whitespace-nowrap border border-transparent px-2 font-pixel text-lg text-foreground/80 hover:border-warn hover:text-warn sm:flex"
            >
              {settings.fx ? <Zap className="h-4 w-4" aria-hidden="true" /> : <ZapOff className="h-4 w-4" aria-hidden="true" />}
              <span>FX {settings.fx ? 'ON' : 'OFF'}</span>
              <span className="sr-only">화면 효과 켜기/끄기</span>
            </button>
          </nav>

          <form onSubmit={onSubmit} className="flex items-center gap-2 bg-crt-2 px-2 pb-2">
            <label htmlFor="address-bar" className="shrink-0 font-pixel text-lg text-foreground/60">
              주소(D)
            </label>
            <input
              id="address-bar"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              inputMode="url"
              enterKeyHint="go"
              className="min-h-9 w-full min-w-0 border border-[#3a443d] bg-black px-2 font-mono text-sm text-aqua outline-none focus:border-aqua"
            />
            <button
              type="submit"
              className="min-h-9 shrink-0 border border-[#3a443d] px-3 font-pixel text-lg text-foreground/90 hover:border-aqua hover:text-aqua"
            >
              이동
            </button>
          </form>
        </header>

        <main className={cn('flex-1', contentClassName)}>{children}</main>

        <footer className="flex items-center justify-between gap-2 border-t-2 border-[#2b322d] bg-black px-3 py-1 font-pixel text-base text-foreground/60">
          <p className="flex shrink-0 items-center gap-2 whitespace-nowrap">
            <span className="inline-block h-2 w-2 bg-phosphor" aria-hidden="true" />
            완료
          </p>
          <div className="flex min-w-0 items-center gap-3">
            <Link href="/privacy" className="shrink-0 underline-offset-2 hover:text-phosphor hover:underline">
              개인정보처리방침
            </Link>
            {/* <details> keeps every link in the server HTML even while collapsed. */}
            <details className="relative shrink-0">
              <summary className="cursor-pointer list-none hover:text-phosphor">FAMILY SITE ▴</summary>
              <ul className="absolute bottom-full right-0 z-20 mb-2 max-h-72 w-56 overflow-y-auto border-2 border-[#2b322d] bg-black p-2 text-base">
                <li>
                  <a href="/family" target="_blank" rel="noopener" className="block px-1 text-phosphor hover:underline">
                    전체 보기 →
                  </a>
                </li>
                {FAMILY_SITES.map((site) => (
                  <li key={site.url}>
                    <a href={site.url} target="_blank" rel="noopener noreferrer" className="block truncate px-1 hover:text-phosphor hover:underline">
                      {site.name}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
            <span className="hidden truncate md:inline">인터넷 | 56Kbps | 보호 모드: 해제</span>
          </div>
        </footer>
      </div>

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-[80] grid h-12 w-12 place-items-center border-2 border-phosphor bg-black/90 text-phosphor shadow-[3px_3px_0_#000] active:bg-phosphor active:text-black md:h-11 md:w-11 md:hover:bg-phosphor md:hover:text-black"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
          <span className="sr-only">맨 위로</span>
        </button>
      )}
    </div>
  )
}
