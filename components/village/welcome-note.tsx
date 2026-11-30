'use client'

import { useEffect, useState } from 'react'
import { Mail, X } from 'lucide-react'
import { useArchive } from '@/lib/archive-store'
import { useGlitchNavigate } from '@/lib/glitch'
import { usePersistentStore } from '@/lib/persistent-store'
import { welcomeNoteStore } from '@/lib/stores'

/**
 * 처음 마을에 온 사람에게 하늘이가 메신저 쪽지를 보낸다.
 * "어디부터 가지?"에 대한 답을 설명문 대신 그 시절 방식으로 준다.
 * 닫거나 미니홈피에 한 번이라도 가면 다시 뜨지 않는다.
 */
export function WelcomeNote() {
  const navigate = useGlitchNavigate()
  const { ids } = useArchive()
  const [dismissed, setDismissed] = usePersistentStore(welcomeNoteStore)
  const [open, setOpen] = useState(false)
  const visitedHomepage = ids.includes('personal-homepage')

  useEffect(() => {
    if (dismissed || visitedHomepage) return
    const id = window.setTimeout(() => setOpen(true), 2200)
    return () => window.clearTimeout(id)
  }, [dismissed, visitedHomepage])

  if (!open || dismissed || visitedHomepage) return null

  const close = () => {
    setOpen(false)
    setDismissed(true)
  }
  const go = () => {
    setDismissed(true)
    navigate('/homepage')
  }

  return (
    <div
      role="dialog"
      aria-label="하늘이님이 보낸 쪽지"
      className="toast-in fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[96] font-sans sm:inset-x-auto sm:right-4 sm:w-80"
    >
      <div className="win-bevel bg-win p-[3px] text-black shadow-[4px_4px_0_rgba(0,0,0,.6)]">
        <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-win-blue to-[#3a6ea5] px-2 py-1 text-white">
          <p className="flex min-w-0 items-center gap-1.5 text-xs font-bold">
            <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">쪽지가 도착했습니다</span>
          </p>
          <button type="button" onClick={close} className="win-bevel grid h-5 w-5 shrink-0 place-items-center bg-win text-black active:win-inset" aria-label="쪽지 닫기">
            <X className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>

        <div className="flex gap-3 p-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center border border-[#808080] bg-[#ffe9f1] text-xl" aria-hidden="true">
            ☁
          </span>
          <div className="min-w-0 text-[13px] leading-relaxed">
            <p>
              <b className="text-[#0a246a]">하늘이</b>
              <span className="text-[#2e7d32]"> (온라인)</span>님이 보낸 쪽지
            </p>
            <p className="win-inset mt-1.5 bg-white px-2 py-1.5 [word-break:keep-all]">
              야 너 진짜 오랜만이다!! ㅋㅋ
              <br />
              내 미니홈피 놀러와~ 방명록도 남겨줘 ^^
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-1.5 px-3 pb-3">
          <button type="button" onClick={go} className="win-bevel min-h-9 bg-win px-3 text-[13px] font-bold active:win-inset sm:min-h-8">
            미니홈피 가기
          </button>
          <button type="button" onClick={close} className="win-bevel min-h-9 bg-win px-3 text-[13px] active:win-inset sm:min-h-8">
            나중에
          </button>
        </div>
      </div>
    </div>
  )
}
