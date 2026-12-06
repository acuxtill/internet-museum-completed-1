'use client'

import { useEffect, useState } from 'react'
import { Mail, X } from 'lucide-react'
import type { Place } from '@/lib/data/places'
import { useGlitchNavigate } from '@/lib/glitch'
import { usePersistentStore } from '@/lib/persistent-store'
import { welcomeNoteStore } from '@/lib/stores'
import { cn } from '@/lib/utils'

/** 추천 동선의 첫 장소마다 하늘이가 보내는 쪽지 내용 */
const MESSAGES: Record<string, { body: string; cta: string }> = {
  homepage: { body: '내 미니홈피 놀러와~ 방명록도 남겨줘 ^^', cta: '미니홈피 가기' },
  pc: { body: '나 동호회 가입했다 ㅋㅋ 너도 접속해봐~ 삐- 지지직', cta: 'PC통신 접속' },
  chat: { body: '채팅방에 애들 다 모여있음 ㄱㄱ', cta: '채팅방 가기' },
  blog: { body: '나 블로그 시작했어!! 첫 글 읽고 댓글 좀 ^^;', cta: '블로그 가기' },
  games: { body: '컴퓨터실 그 게임 기억나? 오락실에 다 있음 ㅋㅋ', cta: '오락실 가기' },
  music: { body: 'MP3에 넣을 노래 추천해줘~ 레코드 가게 ㄱ', cta: '음악 듣기' },
  ucc: { body: '이 UCC 봤어?? 완전 웃김 ㅋㅋㅋ', cta: 'UCC 보기' },
}

/**
 * 하늘이가 보내는 메신저 쪽지. 세대를 고른 뒤, 추천 동선의 첫 장소로 안내한다.
 * 화면을 덮는 팝업 대신 레이아웃 안에 놓는다.
 *  - scene: 데스크톱 마을 하늘의 왼쪽 위 (건물이 낮은 쪽이라 아무것도 가리지 않는다)
 *  - inline: 모바일 장소 목록 위에 한 칸으로
 * 닫거나 그 장소에 한 번이라도 가면 다시 뜨지 않는다.
 */
export function WelcomeNote({ place, variant, className }: { place: Place; variant: 'scene' | 'inline'; className?: string }) {
  const navigate = useGlitchNavigate()
  const [dismissed, setDismissed] = usePersistentStore(welcomeNoteStore)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (dismissed) return
    const id = window.setTimeout(() => setOpen(true), variant === 'scene' ? 1200 : 600)
    return () => window.clearTimeout(id)
  }, [dismissed, variant])

  if (!open || dismissed) return null

  const message = MESSAGES[place.id] ?? MESSAGES.homepage
  const close = () => {
    setOpen(false)
    setDismissed(true)
  }
  const go = () => {
    setDismissed(true)
    navigate(place.href)
  }

  if (variant === 'inline') {
    return (
      <div role="status" aria-label="하늘이님이 보낸 쪽지" className={cn('toast-in win-bevel bg-win p-[3px] font-sans text-black', className)}>
        <div className="flex items-center gap-2 px-1.5 py-1">
          <span className="grid h-8 w-8 shrink-0 place-items-center border border-[#808080] bg-[#ffe9f1] text-base" aria-hidden="true">
            ☁
          </span>
          <p className="min-w-0 flex-1 text-[12px] leading-snug [word-break:keep-all]">
            <b className="text-[#0a246a]">하늘이</b>: {message.body}
          </p>
          <button type="button" onClick={go} className="win-bevel min-h-9 shrink-0 bg-win px-2 text-[12px] font-bold active:win-inset">
            가기
          </button>
          <button type="button" onClick={close} className="win-bevel grid h-9 w-8 shrink-0 place-items-center bg-win active:win-inset" aria-label="쪽지 닫기">
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div role="dialog" aria-label="하늘이님이 보낸 쪽지" className={cn('toast-in w-64 font-sans', className)}>
      <div className="win-bevel bg-win p-[3px] text-black shadow-[4px_4px_0_rgba(0,0,0,.6)]">
        <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-win-blue to-[#3a6ea5] px-2 py-0.5 text-white">
          <p className="flex min-w-0 items-center gap-1.5 text-[11px] font-bold">
            <Mail className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="truncate">하늘이 (온라인)님의 쪽지</span>
          </p>
          <button type="button" onClick={close} className="win-bevel grid h-4 w-4 shrink-0 place-items-center bg-win text-black active:win-inset" aria-label="쪽지 닫기">
            <X className="h-2.5 w-2.5" aria-hidden="true" />
          </button>
        </div>
        <p className="win-inset m-2 bg-white px-2 py-1.5 text-[12px] leading-relaxed [word-break:keep-all]">
          야 너 진짜 오랜만이다!! ㅋㅋ
          <br />
          {message.body}
        </p>
        <div className="flex justify-end gap-1 px-2 pb-2">
          <button type="button" onClick={go} className="win-bevel min-h-7 bg-win px-2.5 text-[12px] font-bold active:win-inset">
            {message.cta}
          </button>
          <button type="button" onClick={close} className="win-bevel min-h-7 bg-win px-2.5 text-[12px] active:win-inset">
            나중에
          </button>
        </div>
      </div>
    </div>
  )
}
