'use client'

import Link from 'next/link'
import { Archive, Clock, Gamepad2, Home, MessageSquare, Music, NotebookPen, Radio, Tv } from 'lucide-react'
import type { CSSProperties, MouseEvent } from 'react'
import { useArchive } from '@/lib/archive-store'
import { PLACES, type Place } from '@/lib/data/places'
import { nextHint, recordsAt, routeFor } from '@/lib/data/routes'
import { useGlitchNavigate } from '@/lib/glitch'
import { useHydrated, usePersistentStore } from '@/lib/persistent-store'
import { memoryStore } from '@/lib/stores'
import { cn } from '@/lib/utils'
import { ACCENTS, Building, NewBadge } from './building'
import { NightSky } from './night-sky'
import { GenerationPicker, QuestPanel } from './quest-panel'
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
        <p className="mt-1 text-lg text-foreground/60">{place.years}</p>
      </div>
      <div
        className="relative w-full max-w-[150px] transition-[transform,filter] duration-300 [filter:drop-shadow(0_0_0_transparent)] group-hover:-translate-y-1.5 group-hover:[filter:drop-shadow(0_0_14px_var(--glow))] group-focus-visible:-translate-y-1.5 group-focus-visible:[filter:drop-shadow(0_0_14px_var(--glow))]"
        style={{ '--glow': `color-mix(in oklab, ${accent.hex} 55%, transparent)` } as CSSProperties}
      >
        <Building place={place} discovered={discovered} recommended={recommended} />
      </div>
      {/* 건물 앞 바닥에 번지는 불빛 */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-1/2 block h-5 w-[130%] -translate-x-1/2 rounded-[50%] opacity-25 blur-md transition-opacity duration-300 group-hover:opacity-60"
        style={{ background: accent.hex }}
      />
      <span
        className={cn(
          'relative mt-3 px-1.5 py-0.5 text-center font-pixel text-base leading-tight text-foreground/70 transition-colors group-hover:text-black group-focus-visible:text-black',
          accent.hoverBg,
        )}
      >
        {place.label}
        <span aria-hidden="true" className={cn('block text-sm', progress.got === progress.total ? 'text-phosphor' : 'opacity-70')}>
          기록 {progress.got}/{progress.total}
        </span>
      </span>
    </Link>
  )
}

export function InternetVillage() {
  const { ids, count, total, endingUnlocked } = useArchive()
  const [period, setPeriod] = usePersistentStore(memoryStore)
  const hydrated = useHydrated()
  const onNavigate = useGlitchLink()

  const route = routeFor(period)
  const hint = nextHint(period, ids)
  const nextPlaceId = period ? hint?.place?.id : undefined
  // 하늘이 쪽지는 동선의 첫 장소로 안내한다. 이미 들른 곳이면 띄우지 않는다.
  const notePlace = period && !ids.includes(route[0].archiveId) ? route[0] : null

  return (
    <div className="min-h-dvh bg-background bg-grid">
      <VillageSides />
      <div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-3 py-4 sm:px-6 sm:py-6">
        <header className="border-2 border-phosphor/50 bg-crt p-4">
          <p className="font-pixel text-base tracking-[0.15em] text-phosphor/70 sm:text-lg sm:tracking-[0.3em]">404: INTERNET NOT FOUND</p>
          <h1 className="glow font-pixel text-5xl leading-none text-phosphor sm:text-6xl">INTERNET VILLAGE</h1>
          <p className="mt-2 text-sm text-foreground/80 [word-break:keep-all]">
            인터넷은 사라지지 않았지만, 우리가 사용하던 인터넷은 사라졌다. 마을 곳곳에 흩어진 기록을 모으세요.
          </p>
        </header>

        {!hydrated ? (
          <div aria-hidden="true" className="min-h-40 border-2 border-t-0 border-phosphor/50 bg-black" />
        ) : period ? (
          <QuestPanel
            period={period}
            route={route}
            found={ids}
            count={count}
            total={total}
            hint={hint}
            endingUnlocked={endingUnlocked}
            onNavigate={onNavigate}
            onReset={() => setPeriod(null)}
          />
        ) : (
          <GenerationPicker onChoose={setPeriod} />
        )}

        {/* desktop: village scene */}
        <section
          aria-label="인터넷 마을 지도"
          className="relative hidden min-h-[560px] flex-1 flex-col justify-end overflow-hidden border-2 border-t-0 border-phosphor/50 bg-[#020403] md:flex"
        >
          <NightSky />

          {hydrated && notePlace && <WelcomeNote place={notePlace} variant="scene" className="absolute left-4 top-4 z-20" />}

          <div className="relative flex items-end gap-3 px-6 pt-32 lg:gap-5 lg:px-10">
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

        {/* mobile: card list (추천 동선 순서대로) */}
        <section aria-label="인터넷 마을 장소 목록" className="flex-1 border-2 border-t-0 border-phosphor/50 bg-crt p-3 md:hidden">
          {hydrated && notePlace && <WelcomeNote place={notePlace} variant="inline" className="mb-3" />}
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
                        {(recommended || !discovered) && <NewBadge recommended={recommended} className="text-xs" />}
                      </span>
                      <span className="mt-1 block text-sm text-foreground">{`"${place.tagline}"`}</span>
                      <span className="block font-pixel text-base text-foreground/60">{place.years}</span>
                    </span>
                    <span className={cn('shrink-0 font-pixel text-lg', progress.got === progress.total ? 'text-phosphor' : 'text-foreground/60')}>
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
          <TaskLink href="/archive" icon={Archive} label={`ARCHIVE ${count}/${total}`} onNavigate={onNavigate} />
          <TaskLink href="/timeline" icon={Clock} label="TIMELINE" onNavigate={onNavigate} />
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
}: {
  href: string
  icon: typeof Home
  label: string
  onNavigate: ReturnType<typeof useGlitchLink>
}) {
  return (
    <Link
      href={href}
      onClick={(event) => onNavigate(event, href)}
      className="flex min-h-11 items-center justify-center gap-2 border-2 border-phosphor/60 px-4 font-pixel text-xl text-phosphor hover:bg-phosphor hover:text-black"
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {label}
    </Link>
  )
}
