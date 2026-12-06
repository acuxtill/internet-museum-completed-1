'use client'

import { useEffect, useRef, useState } from 'react'
import { useGlitchNavigate } from '@/lib/glitch'
import { useArchive } from '@/lib/archive-store'
import { bootSeenStore } from '@/lib/stores'
import { BlockBar } from '@/components/archive-progress'

const BIOS_LINES = [
  'NETBIOS v2.01  (C) 2001 INTERNET MUSEUM SYSTEMS',
  'CPU : PENTIUM III 800MHz ........ OK',
  'MEMORY TEST : 131072K ........... OK',
  'MODEM : 56K V.90 ................ OK',
  'ATDT 01410 ...',
]

const BAR_WIDTH = 20

export function BootScreen() {
  const navigate = useGlitchNavigate()
  const { count, total } = useArchive()
  const [visibleLines, setVisibleLines] = useState(0)
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const enterRef = useRef<HTMLButtonElement>(null)
  const ready = progress >= 100

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setVisibleLines(BIOS_LINES.length)
      setProgress(100)
      return
    }
    const timers = BIOS_LINES.map((_, index) => window.setTimeout(() => setVisibleLines(index + 1), 220 * (index + 1)))
    let frame = 0
    let start: number | null = null
    const duration = 2600
    const delay = 220 * BIOS_LINES.length + 150
    const tick = (now: number) => {
      if (start === null) start = now
      const elapsed = now - start - delay
      if (elapsed > 0) {
        const t = Math.min(1, elapsed / duration)
        const stepped = Math.floor((t < 0.7 ? t * 1.15 : 0.805 + (t - 0.7) * 0.65) * 100)
        setProgress(t >= 1 ? 100 : Math.min(99, stepped))
        if (t >= 1) return
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      timers.forEach((id) => window.clearTimeout(id))
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    enterRef.current?.focus({ preventScroll: true })
    // 한 번 끝까지 (또는 SKIP으로) 본 사람은 다음 방문부터 연출을 건너뛴다
    bootSeenStore.set(true)
  }, [ready])

  const enter = () => {
    if (!ready || leaving) return
    setLeaving(true)
    navigate('/village', 650)
  }

  const skip = () => {
    setVisibleLines(BIOS_LINES.length)
    setProgress(100)
  }

  const filled = Math.round((progress / 100) * BAR_WIDTH)
  const status = progress < 35 ? 'DIALING...' : progress < 70 ? 'HANDSHAKING...' : progress < 100 ? 'CONNECTING...' : 'CONNECTED.'

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-black px-4 py-10 font-pixel text-phosphor">
      <div className="noise pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true" />

      <div className="relative w-full max-w-2xl">
        <ul className="mb-8 min-h-[7.5rem] space-y-0.5 text-base text-phosphor/70 sm:text-lg" aria-label="부팅 로그">
          {BIOS_LINES.slice(0, visibleLines).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>

        <div className="border-y-2 border-dashed border-phosphor/60 py-8 text-center">
          <p className="text-sm tracking-[0.4em] text-phosphor/60">404: INTERNET NOT FOUND</p>
          <h1 className="glow glitch-text mt-2 text-5xl tracking-widest sm:text-7xl" data-text="INTERNET MUSEUM">
            INTERNET MUSEUM
          </h1>
          <p className="mt-2 text-lg text-foreground/80 sm:text-xl">사라진 인터넷 박물관</p>

          <p className="mt-8 text-xl tracking-widest sm:text-2xl">SYSTEM BOOTING...</p>
          <div
            role="progressbar"
            aria-label="접속 진행률"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="mt-3 flex items-center justify-center gap-3 text-2xl leading-none sm:text-3xl"
          >
            <BlockBar filled={filled} segments={BAR_WIDTH} />
            <span className="min-w-[4ch] shrink-0 whitespace-nowrap text-left">{progress}%</span>
          </div>
          <p className={ready ? 'mt-2 text-xl text-aqua' : 'caret mt-2 text-xl'} aria-live="polite">
            {status}
          </p>
        </div>

        <div className="border-b-2 border-dashed border-phosphor/60 py-8 text-center">
          <p className="text-xl tracking-[0.3em] text-foreground/70">EST. 2001 — 2010</p>
          <button
            ref={enterRef}
            type="button"
            onClick={enter}
            disabled={!ready}
            className="mt-6 min-h-16 w-full max-w-xs whitespace-nowrap border-2 border-phosphor px-4 text-3xl tracking-[0.2em] transition-colors min-[380px]:text-4xl sm:px-10 sm:tracking-[0.3em] enabled:hover:bg-phosphor enabled:hover:text-black disabled:border-phosphor/30 disabled:text-phosphor/30 sm:w-auto"
          >
            {leaving ? 'LOADING' : ready ? '[ ENTER ]' : '[ WAIT ]'}
          </button>
          {count > 0 && (
            <p className="mt-4 text-lg text-foreground/60">
              {'이전 접속 기록 발견 — '}
              {count}/{total} RECORDS
            </p>
          )}
        </div>

        {!ready && (
          <button
            type="button"
            onClick={skip}
            className="absolute -bottom-12 right-0 min-h-10 px-3 text-lg text-foreground/50 hover:text-phosphor"
          >
            {'SKIP >>'}
          </button>
        )}
      </div>

      <a href="#readme" className="relative mt-16 text-base tracking-widest text-foreground/40 hover:text-phosphor sm:text-lg">
        ▼ README.TXT — 박물관 안내문
      </a>
    </main>
  )
}
