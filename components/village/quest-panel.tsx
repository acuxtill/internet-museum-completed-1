'use client'

import Link from 'next/link'
import { TriangleAlert } from 'lucide-react'
import type { MouseEvent } from 'react'
import { ArchiveProgress } from '@/components/archive-progress'
import { discover } from '@/lib/archive-store'
import { ENDING_THRESHOLD } from '@/lib/data/archive'
import type { Place } from '@/lib/data/places'
import { PERIODS, recordsAt, type nextHint } from '@/lib/data/routes'
import type { MemoryPeriod } from '@/lib/stores'
import { cn } from '@/lib/utils'

type NavigateHandler = (event: MouseEvent<HTMLAnchorElement>, href: string) => void

/**
 * 처음 온 사람에게 묻는 첫 질문. 답에 따라 7개 건물을 도는 순서가 정해진다.
 */
export function GenerationPicker({ onChoose }: { onChoose: (period: MemoryPeriod) => void }) {
  return (
    <section aria-labelledby="generation-q" className="border-2 border-t-0 border-warn/70 bg-black p-4 sm:p-5">
      <p className="font-pixel text-lg tracking-widest text-warn">STEP 1 / 기억 불러오기</p>
      <h2 id="generation-q" className="glow mt-1 font-pixel text-3xl leading-tight text-phosphor sm:text-4xl">
        언제 인터넷을 시작했나요?
      </h2>
      <p className="mt-1 text-sm text-foreground/70 [word-break:keep-all]">
        고르면 마을 7곳을 도는 순서가 정해집니다. 곳곳에 흩어진 기록 31개를 모아 보세요.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
        {PERIODS.map((period) => (
          <button
            key={period.id}
            type="button"
            onClick={() => {
              onChoose(period.id)
              discover('memory-profile')
            }}
            className="min-h-14 border-2 border-phosphor/50 bg-crt px-3 py-2 text-left font-pixel text-xl text-aqua hover:border-phosphor hover:bg-phosphor hover:text-black focus-visible:border-phosphor sm:text-2xl"
          >
            {period.label}
          </button>
        ))}
      </div>
    </section>
  )
}

/**
 * 마을 첫 화면의 중심: "기록 n/31 · 다음 힌트".
 * 건물을 '골라야 할 메뉴'가 아니라 '모아야 할 장소'로 보이게 한다.
 */
export function QuestPanel({
  period,
  route,
  found,
  count,
  total,
  hint,
  endingUnlocked,
  onNavigate,
  onReset,
}: {
  period: MemoryPeriod
  route: Place[]
  found: string[]
  count: number
  total: number
  hint: ReturnType<typeof nextHint>
  endingUnlocked: boolean
  onNavigate: NavigateHandler
  onReset: () => void
}) {
  const left = Math.max(0, ENDING_THRESHOLD - count)
  const periodLabel = PERIODS.find((p) => p.id === period)?.label ?? ''
  const hintHref = hint?.place?.href ?? hint?.item.route

  return (
    <section aria-label="기록 수집 현황" className="grid gap-3 border-2 border-t-0 border-phosphor/50 bg-black p-3 sm:p-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <Link href="/archive" onClick={(event) => onNavigate(event, '/archive')} className="group block outline-none" aria-label={`아카이브 보기: 기록 ${total}개 중 ${count}개 발견`}>
        <p className="font-pixel text-lg tracking-widest text-foreground/60 group-hover:text-phosphor">모은 기록</p>
        <p className="glow font-pixel text-5xl leading-none text-phosphor sm:text-6xl">
          {String(count).padStart(2, '0')}
          <span className="text-3xl text-phosphor/50 sm:text-4xl">/{total}</span>
        </p>
        <ArchiveProgress count={count} total={total} segments={16} compact className="mt-1" />
        <p className={cn('mt-1 font-pixel text-lg', endingUnlocked ? 'text-warn' : 'text-foreground/70')}>
          {endingUnlocked ? '! 마지막 신호가 감지되었습니다' : `마지막 신호까지 기록 ${left}개`}
        </p>
      </Link>

      <div className="flex min-w-0 flex-col gap-2">
        {endingUnlocked && (
          <Link
            href="/ending"
            onClick={(event) => onNavigate(event, '/ending')}
            className="blink flex min-h-11 items-center justify-center gap-2 border-2 border-warn px-3 font-pixel text-xl text-warn hover:bg-warn hover:text-black"
          >
            <TriangleAlert className="h-4 w-4" aria-hidden="true" />
            SIGNAL LOST? 신호 확인하기
          </Link>
        )}
        {hint && hintHref ? (
          <Link
            href={hintHref}
            onClick={(event) => onNavigate(event, hintHref)}
            className="group flex flex-col gap-1 border-2 border-aqua/70 bg-crt p-3 hover:border-aqua sm:flex-row sm:items-center sm:gap-3"
          >
            <span className="min-w-0 flex-1">
              <span className="block font-pixel text-lg text-aqua">다음 힌트</span>
              <span className="block text-sm text-foreground [word-break:keep-all]">{hint.item.hint}</span>
            </span>
            <span className="shrink-0 font-pixel text-xl text-aqua group-hover:underline">{hint.place ? `${hint.place.label} →` : '찾으러 가기 →'}</span>
          </Link>
        ) : (
          <p className="border-2 border-phosphor bg-crt p-3 font-pixel text-xl text-phosphor">모든 기록을 모았습니다. 수고했어요!</p>
        )}

        <div className="flex flex-wrap items-center gap-x-1 gap-y-1">
          <span className="mr-1 font-pixel text-base text-foreground/50">{periodLabel} 동선</span>
          {route.map((place, index) => {
            const records = recordsAt(place)
            const got = records.filter((record) => found.includes(record.id)).length
            const done = got === records.length
            const current = hint?.place?.id === place.id
            return (
              <span key={place.id} className="flex items-center gap-1">
                {index > 0 && <span aria-hidden="true" className="text-foreground/30">›</span>}
                <span
                  className={cn(
                    'border px-1.5 font-pixel text-base leading-tight',
                    current ? 'border-aqua text-aqua' : done ? 'border-phosphor/60 text-phosphor' : 'border-foreground/20 text-foreground/60',
                  )}
                >
                  {place.label.split(' ')[0]} {done ? '✓' : `${got}/${records.length}`}
                </span>
              </span>
            )
          })}
          <button type="button" onClick={onReset} className="ml-auto font-pixel text-base text-foreground/50 underline-offset-2 hover:text-warn hover:underline">
            세대 다시 고르기
          </button>
        </div>
      </div>
    </section>
  )
}
