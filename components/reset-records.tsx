'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

/** 화면 효과 설정, 픽셀 프로필, 모두의 방명록 열쇠는 남기고 체험 기록(inf:*)만 지운다 */
const KEEP = new Set(['inf:settings:v1', 'inf:profile:v2', 'inf:shared-guestbook:v1'])

function wipeRecords() {
  try {
    const keys: string[] = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key?.startsWith('inf:') && !KEEP.has(key)) keys.push(key)
    }
    keys.forEach((key) => localStorage.removeItem(key))
  } catch {}
  // 메모리에 남은 값까지 비우도록 새로 불러온다 → 접속 연출부터 다시 시작
  window.location.replace('/')
}

/**
 * 마지막 신호를 본 사람이 처음부터 다시 즐길 수 있게 내 기록을 지우는 버튼.
 * tone: paper = 엔딩의 흰 화면, crt = 아카이브의 검은 터미널 화면
 */
export function ResetRecords({ tone = 'crt', className }: { tone?: 'paper' | 'crt'; className?: string }) {
  const [asking, setAsking] = useState(false)
  const paper = tone === 'paper'

  if (!asking) {
    return (
      <button
        type="button"
        onClick={() => setAsking(true)}
        className={cn(
          paper
            ? 'font-mono text-sm text-black/55 underline underline-offset-4 hover:text-black'
            : 'font-pixel text-lg text-foreground/55 hover:text-phosphor',
          className,
        )}
      >
        {paper ? '처음부터 다시 접속하기 (내 기록 초기화)' : 'C:\\> FORMAT ARCHIVE — 내 기록 초기화'}
      </button>
    )
  }

  return (
    <div
      role="alertdialog"
      aria-labelledby="reset-title"
      aria-describedby="reset-desc"
      className={cn(
        'mx-auto max-w-md border-2 p-4 text-left',
        paper ? 'border-black bg-white font-mono text-black' : 'border-error bg-black font-pixel text-foreground',
        className,
      )}
    >
      <p id="reset-title" className={cn(paper ? 'text-xs tracking-[0.3em]' : 'text-xl text-error')}>
        WARNING: ALL RECORDS WILL BE LOST
      </p>
      <p id="reset-desc" className={cn('mt-2 [word-break:keep-all]', paper ? 'text-sm leading-6 text-black/70' : 'text-lg leading-6 text-foreground/75')}>
        모은 기록과 배지, 이 브라우저에 남긴 방명록·채팅·게임 점수가 모두 지워지고 첫 접속 화면부터 다시 시작해요. 정말 초기화할까요?
      </p>
      <div className="mt-4 flex justify-end gap-2">
        <button
          type="button"
          autoFocus
          onClick={() => setAsking(false)}
          className={cn('px-4 py-1.5', paper ? 'border border-black hover:bg-black hover:text-white' : 'border border-phosphor text-lg text-phosphor hover:bg-phosphor hover:text-black')}
        >
          아니요
        </button>
        <button
          type="button"
          onClick={wipeRecords}
          className={cn('px-4 py-1.5', paper ? 'border border-black bg-black text-white hover:bg-white hover:text-black' : 'border border-error text-lg text-error hover:bg-error hover:text-black')}
        >
          예, 초기화
        </button>
      </div>
    </div>
  )
}
