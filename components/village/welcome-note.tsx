'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Mail, X } from 'lucide-react'
import { discover } from '@/lib/archive-store'
import { PERIODS, routeFor } from '@/lib/data/routes'
import { useGlitchNavigate } from '@/lib/glitch'
import { usePersistentStore } from '@/lib/persistent-store'
import { memoryStore, welcomeNoteStore, type MemoryPeriod } from '@/lib/stores'
import { cn } from '@/lib/utils'

/** 하늘이가 추천 동선의 첫 장소를 권하는 말 */
const INVITES: Record<string, string> = {
  homepage: '그럼 내 미니홈피부터 놀러와~ 방명록도 남겨줘 ^^',
  pc: '그럼 PC통신부터 접속해봐 ㅋㅋ 삐- 지지직',
  chat: '그럼 채팅방부터 가봐~ 애들 다 모여있음 ㄱㄱ',
  blog: '그럼 내 블로그부터 와봐! 첫 글에 댓글 좀 ^^;',
  games: '그럼 오락실부터 가자 ㅋㅋ 컴퓨터실 그 게임 다 있음',
  music: '그럼 레코드 가게부터 가봐~ MP3에 넣을 노래 고르자',
  ucc: '그럼 UCC부터 봐봐 ㅋㅋㅋ 완전 웃김',
}

/**
 * 하늘이가 보내는 메신저 쪽지.
 * 1) "너 인터넷 언제부터 했더라?" — 고른 세대로 마을을 도는 순서가 정해진다.
 * 2) 답하면 그 동선의 첫 장소로 안내하고, 닫으면 다시 뜨지 않는다.
 *
 * 화면을 덮는 팝업이 아니라 레이아웃 안에 놓는다.
 *  - scene: 데스크톱 마을 하늘의 왼쪽 위 (건물이 낮은 쪽이라 아무것도 가리지 않는다)
 *  - inline: 모바일 장소 목록 위
 */
export function WelcomeNote({ variant, className }: { variant: 'scene' | 'inline'; className?: string }) {
  const navigate = useGlitchNavigate()
  const [dismissed, setDismissed] = usePersistentStore(welcomeNoteStore)
  const [period, setPeriod] = usePersistentStore(memoryStore)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (dismissed) return
    const id = window.setTimeout(() => setOpen(true), 1200)
    return () => window.clearTimeout(id)
  }, [dismissed])

  if (!open || dismissed) return null

  const first = routeFor(period)[0]
  const close = () => setDismissed(true)
  const choose = (id: MemoryPeriod) => {
    setPeriod(id)
    discover('memory-profile')
  }
  const go = () => {
    setDismissed(true)
    navigate(first.href)
  }

  const inline = variant === 'inline'

  return (
    <div role="dialog" aria-label="하늘이님이 보낸 쪽지" className={cn('toast-in font-sans', !inline && 'w-[21rem]', className)}>
      <div className="win-bevel bg-win p-[3px] text-black shadow-[4px_4px_0_rgba(0,0,0,.6)]">
        <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-win-blue to-[#3a6ea5] px-2 py-0.5 text-white">
          <p className="flex min-w-0 items-center gap-1.5 text-[11px] font-bold">
            <Mail className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="truncate">하늘이 (온라인)님이 보낸 쪽지</span>
          </p>
          <button
            type="button"
            onClick={close}
            className={cn('win-bevel grid shrink-0 place-items-center bg-win text-black active:win-inset', inline ? 'h-6 w-6' : 'h-4 w-4')}
            aria-label="쪽지 닫기"
          >
            <X className={inline ? 'h-3.5 w-3.5' : 'h-2.5 w-2.5'} aria-hidden="true" />
          </button>
        </div>

        <div className="flex gap-2 p-2">
          <span className="grid h-8 w-8 shrink-0 place-items-center border border-[#808080] bg-[#ffe9f1] text-base" aria-hidden="true">
            ☁
          </span>
          <div className="min-w-0 flex-1 text-[12px] leading-relaxed">
            <p className="win-inset bg-white px-2 py-1 [word-break:keep-all]">
              {period ? (
                <>
                  {period === 'unknown' ? '기억 안 나? ㅋㅋ 하긴 오래됐지' : `아 ${PERIODS.find((p) => p.id === period)?.label.replace(/ /g, '')}! 나랑 비슷하네 ㅋㅋ`}
                  <br />
                  {INVITES[first.id]}
                </>
              ) : (
                <>
                  야 너 진짜 오랜만이다!! ㅋㅋ
                  <br />
                  근데 너 인터넷 언제부터 했더라?
                </>
              )}
            </p>
          </div>
        </div>

        {period ? (
          <div className="flex justify-end gap-1 px-2 pb-2">
            <button type="button" onClick={go} className="win-bevel min-h-8 bg-win px-2.5 text-[12px] font-bold active:win-inset sm:min-h-7">
              {first.label.split(' ')[0]} 가기
            </button>
            <button type="button" onClick={close} className="win-bevel min-h-8 bg-win px-2.5 text-[12px] active:win-inset sm:min-h-7">
              나중에
            </button>
          </div>
        ) : (
          <div className={cn('grid gap-1 px-2 pb-2', inline ? 'grid-cols-2' : 'grid-cols-4')}>
            {PERIODS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => choose(p.id)}
                className="win-bevel min-h-8 bg-win px-1 text-[11px] leading-tight active:win-inset sm:min-h-7 [word-break:keep-all]"
              >
                {p.id === 'unknown' ? '기억 안 남' : p.label.replace(/ /g, '')}
              </button>
            ))}
            <Link href="/archive#save" className={cn('pt-0.5 text-right text-[11px] text-[#000080] underline underline-offset-2', inline ? 'col-span-2' : 'col-span-4')}>
              다른 기기에서 하던 기록이 있다면? 이어하기 코드 →
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
