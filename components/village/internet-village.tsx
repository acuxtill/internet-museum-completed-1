'use client'

import Link from 'next/link'
import { Archive, Clock, Gamepad2, Home, MessageSquare, Music, NotebookPen, Radio, Sparkles, Tv, TriangleAlert } from 'lucide-react'
import type { CSSProperties, MouseEvent } from 'react'
import { ArchiveProgress } from '@/components/archive-progress'
import { useArchive } from '@/lib/archive-store'
import { ENDING_THRESHOLD } from '@/lib/data/archive'
import { PLACES, type Place } from '@/lib/data/places'
import { nextHint, recordsAt, routeFor } from '@/lib/data/routes'
import { rankFor } from '@/lib/data/ranks'
import { PixelBadge } from '@/components/pixel-badge'
import { useGlitchNavigate } from '@/lib/glitch'
import { useHydrated, usePersistentStore } from '@/lib/persistent-store'
import { memoryStore } from '@/lib/stores'
import { cn } from '@/lib/utils'
import { ACCENTS, Building, NewBadge } from './building'
import { NightSky } from './night-sky'
import { VillageSides } from './village-sides'
import { WelcomeNote } from './welcome-note'

const ICONS: Record<string, typeof Home> = {
  homepage: Home,
  chat: MessageSquare,
  blog: NotebookPen,
  games: Gamepad2,
  music: Music,
  ucc: Tv,
  pc: Radio,
}

function useGlitchLink() {
  const navigate = useGlitchNavigate()
  return (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
    event.preventDefault()
    navigate(href)
  }
}

/** 이 장소에서 모은 기록 / 전체 기록 */
function placeProgress(place: Place, found: string[]) {
  const records = recordsAt(place)
  return { got: records.filter((record) => found.includes(record.id)).length, total: records.length }
}

function SceneBuilding({
  place,
  discovered,
  recommended,
  progress,
  onNavigate,
}: {
  place: Place
  discovered: boolean
  recommended: boolean
  progress: { got: number; total: number }
  onNavigate: ReturnType<typeof useGlitchLink>
}) {
  const accent = ACCENTS[place.accent]
  return (
    <Link
      href={place.href}
      onClick={(event) => onNavigate(event, place.href)}
      aria-label={`${place.label} — ${place.tagline} (${place.years}), 기록 ${progress.total}개 중 ${progress.got}개${recommended ? ', 다음 목적지' : discovered ? '' : ', 새 장소'}`}
      className="group relative flex min-w-0 flex-1 flex-col items-center outline-none"
    >
      <div
        role="tooltip"
        className={cn(
          'pointer-events-none absolute bottom-full left-1/2 z-10 mb-3 w-52 -translate-x-1/2 border-2 bg-black p-3 text-center font-pixel opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100',
          accent.border,
        )}
      >
        <p className={cn('text-xl leading-tight', accent.text)}>{place.label}</p>
        <p className="mt-1 font-mono text-sm text-foreground">{`"${place.tagline}"`}</p>
        <p className="mt-1 text-lg text-foreground/60">
          {place.years} · 기록 {progress.got}/{progress.total}
        </p>
      </div>
      <div
        className="relative w-full max-w-[150px] transition-[transform,filter] duration-300 [filter:drop-shadow(0_0_0_transparent)] group-hover:-translate-y-1.5 group-hover:[filter:drop-shadow(0_0_14px_var(--glow))] group-focus-visible:-translate-y-1.5 group-focus-visible:[filter:drop-shadow(0_0_14px_var(--glow))]"
        style={{ '--glow': `color-mix(in oklab, ${accent.hex} 55%, transparent)` } as CSSProperties}
      >
        <Building place={place} recommended={recommended} />
      </div>
      {/* 건물 앞 바닥에 번지는 불빛 */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-1/2 block h-5 w-[130%] -translate-x-1/2 rounded-[50%] opacity-25 blur-md transition-opacity duration-300 group-hover:opacity-60"
        style={{ background: accent.hex }}
      />
      <span
        className={cn(
          'relative mt-3 px-1.5 py-0.5 font-pixel text-base leading-tight text-foreground/70 transition-colors group-hover:text-black group-focus-visible:text-black',
          accent.hoverBg,
        )}
      >
        {place.label}
        <span
          aria-hidden="true"
          className={cn(
            'block text-center text-sm group-hover:text-black group-focus-visible:text-black',
            progress.got === progress.total ? 'text-phosphor' : discovered ? 'text-foreground/60' : 'text-foreground/35',
          )}
        >
          {progress.got === progress.total ? `✓ 기록 ${progress.total}/${progress.total}` : `기록 ${progress.got}/${progress.total}`}
        </span>
      </span>
    </Link>
  )
}

export function InternetVillage() {
  const { ids, count, total, endingUnlocked } = useArchive()
  const [period] = usePersistentStore(memoryStore)
  const hydrated = useHydrated()
  const onNavigate = useGlitchLink()

  const route = routeFor(period)
  const hint = nextHint(period, ids)
  const hintHref = hint ? (hint.place?.href ?? hint.item.route) : '/archive'
  const nextPlaceId = hydrated ? hint?.place?.id : undefined

  return (
    <div className="min-h-dvh bg-background bg-grid">
      <VillageSides />
      <div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-3 py-4 sm:px-6 sm:py-6">
        <header className="flex flex-col gap-4 border-2 border-phosphor/50 bg-crt p-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-pixel text-base tracking-[0.15em] text-phosphor/70 sm:text-lg sm:tracking-[0.3em]">404: INTERNET NOT FOUND</p>
            <h1 className="glow font-pixel text-5xl leading-none text-phosphor sm:text-6xl">INTERNET VILLAGE</h1>
            <p className="mt-2 text-sm text-foreground/80">
              인터넷은 사라지지 않았지만, 우리가 사용하던 인터넷은 사라졌다. 건물을 돌며 흩어진 기록을 모으세요.
            </p>
          </div>
          <div className="min-w-0 shrink-0 sm:w-80">
            <Link href="/archive" onClick={(event) => onNavigate(event, '/archive')} className="group block outline-none" aria-label={`아카이브 보기: 기록 ${total}개 중 ${count}개 발견`}>
              <p className="flex items-baseline justify-between gap-3 font-pixel text-lg tracking-widest text-foreground/60 group-hover:text-phosphor">
                <span className="min-w-0 truncate">
                  {hydrated && rankFor(count) ? (
                    <span className="flex items-center gap-1.5 tracking-normal text-warn/90">
                      <PixelBadge rank={rankFor(count)!} className="h-5 w-5" />
                      {rankFor(count)?.level}
                    </span>
                  ) : (
                    '모은 기록'
                  )}
                </span>
                <span className="glow text-3xl leading-none tracking-normal text-phosphor">
                  {String(count).padStart(2, '0')}
                  <span className="text-xl text-phosphor/50">/{total}</span>
                </span>
              </p>
              <ArchiveProgress count={count} total={total} segments={14} compact />
            </Link>
            {/* 다음 힌트: 하단의 "> 기록 15개를 모으면…"과 같은 터미널 말투로 조용히 */}
            <Link
              href={hintHref}
              onClick={(event) => onNavigate(event, hintHref)}
              title={hint?.item.hint}
              className="mt-1 flex min-w-0 font-pixel text-lg leading-tight text-foreground/60 outline-none [word-break:keep-all] hover:text-aqua focus-visible:text-aqua"
            >
              <span className="shrink-0">{'>'}&nbsp;</span>
              <span className="line-clamp-2 min-w-0">
                {hydrated ? (hint ? hint.item.hint : '모든 기록을 모았습니다.') : ''}
                <span aria-hidden="true" className="blink">
                  _
                </span>
              </span>
            </Link>
          </div>
        </header>

        <div className="overflow-hidden border-x-2 border-phosphor/50 bg-black py-1 font-pixel text-lg text-aqua" aria-hidden="true">
          <p className="marquee">
            {'★ 현재 접속자 1,024명 ★ 오늘의 인기 방제: "심심한 사람 들어와" ★ 新 플래시 게임 업데이트 ★ 도토리 2배 이벤트 진행중 ★ 일촌 신청이 3건 있습니다 ★'}
          </p>
        </div>

        {/* desktop: village scene */}
        <section
          aria-label="인터넷 마을 지도"
          className="relative hidden min-h-[400px] flex-1 flex-col justify-end overflow-hidden border-2 border-phosphor/50 bg-[#020403] md:flex"
        >
          <NightSky />

          {hydrated && <WelcomeNote variant="scene" className="absolute left-[27%] top-3 z-20" />}

          <div className="relative flex items-end gap-3 px-6 pt-16 lg:gap-5 lg:px-10">
            {PLACES.map((place) => (
              <SceneBuilding
                key={place.id}
                place={place}
                discovered={ids.includes(place.archiveId)}
                recommended={place.id === nextPlaceId}
                progress={placeProgress(place, ids)}
                onNavigate={onNavigate}
              />
            ))}
          </div>

          {/* 인도 + 도로 */}
          <div aria-hidden="true" className="relative">
            <div className="h-2 border-t-2 border-phosphor/50 bg-[#0d2416]" />
            <div
              className="h-10 bg-[#050b07]"
              style={{
                backgroundImage: 'repeating-linear-gradient(90deg, rgba(61,255,127,.32) 0 26px, transparent 26px 60px)',
                backgroundSize: '100% 2px',
                backgroundRepeat: 'repeat-x',
                backgroundPosition: '0 50%',
              }}
            />
            <div className="pointer-events-none absolute inset-x-0 -top-16 h-16 bg-gradient-to-t from-[#3dff7f]/[0.06] to-transparent" />
          </div>
        </section>

        {/* mobile: card list (추천 동선 순서) */}
        <section aria-label="인터넷 마을 장소 목록" className="flex-1 border-2 border-phosphor/50 bg-crt p-3 md:hidden">
          <div className="relative -mx-3 -mt-3 mb-3 h-28 overflow-hidden border-b-2 border-phosphor/30">
            <NightSky compact />
            <p className="absolute bottom-2 left-3 font-pixel text-lg text-phosphor/90 [text-shadow:0_0_8px_rgba(61,255,127,.5)]">오늘 밤, 어디로 접속할까요?</p>
          </div>
          {hydrated && <WelcomeNote variant="inline" className="mb-3" />}
          <ul className="grid gap-3">
            {route.map((place) => {
              const Icon = ICONS[place.id] ?? Home
              const accent = ACCENTS[place.accent]
              const discovered = ids.includes(place.archiveId)
              const recommended = place.id === nextPlaceId
              const progress = placeProgress(place, ids)
              return (
                <li key={place.id}>
                  <Link
                    href={place.href}
                    onClick={(event) => onNavigate(event, place.href)}
                    className={cn('flex min-h-20 items-center gap-3 border-2 bg-black p-3 active:bg-white/5', accent.border)}
                  >
                    <span className={cn('grid h-12 w-12 shrink-0 place-items-center border-2', accent.border, accent.text)}>
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className={cn('font-pixel text-2xl leading-none', accent.text)}>{place.label}</span>
                        {recommended && <NewBadge recommended className="text-xs" />}
                      </span>
                      <span className="mt-1 block text-sm text-foreground">{`"${place.tagline}"`}</span>
                      <span className="block font-pixel text-base text-foreground/60">{place.years}</span>
                    </span>
                    <span aria-hidden="true" className={cn('shrink-0 text-right font-pixel text-base leading-tight', progress.got === progress.total ? 'text-phosphor' : discovered ? 'text-foreground/60' : 'text-foreground/35')}>
                      기록
                      <br />
                      {progress.got === progress.total ? '✓ ' : ''}
                      {progress.got}/{progress.total}
                    </span>
                    <span className="sr-only">{`기록 ${progress.total}개 중 ${progress.got}개${recommended ? ', 다음 목적지' : discovered ? '' : ', 새 장소'}`}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>

        <nav aria-label="박물관 메뉴" className="grid grid-cols-2 gap-2 border-2 border-t-0 border-phosphor/50 bg-crt-2 p-2 sm:flex sm:flex-wrap">
          <TaskLink href="/timeline" icon={Clock} label="TIMELINE" onNavigate={onNavigate} />
          <TaskLink href="/archive" icon={Archive} label={`ARCHIVE ${count}/${total}`} onNavigate={onNavigate} />
          <TaskLink href="/memory" icon={Sparkles} label="MEMORY" onNavigate={onNavigate} />
          {endingUnlocked ? (
            <TaskLink href="/ending" icon={TriangleAlert} label="SIGNAL LOST?" onNavigate={onNavigate} warn />
          ) : (
            <p className="col-span-2 flex min-h-11 items-center px-2 font-pixel text-lg text-foreground/50 sm:col-span-1 sm:ml-auto">
              {'>'} 기록 {ENDING_THRESHOLD}개를 모으면 무언가 일어납니다... ({Math.min(count, ENDING_THRESHOLD)}/{ENDING_THRESHOLD})
            </p>
          )}
        </nav>
      </div>
    </div>
  )
}

function TaskLink({
  href,
  icon: Icon,
  label,
  onNavigate,
  warn,
}: {
  href: string
  icon: typeof Home
  label: string
  onNavigate: ReturnType<typeof useGlitchLink>
  warn?: boolean
}) {
  return (
    <Link
      href={href}
      onClick={(event) => onNavigate(event, href)}
      className={cn(
        'flex min-h-11 items-center justify-center gap-2 border-2 px-4 font-pixel text-xl',
        warn
          ? 'blink border-warn text-warn hover:bg-warn hover:text-black'
          : 'border-phosphor/60 text-phosphor hover:bg-phosphor hover:text-black',
      )}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {label}
    </Link>
  )
}
