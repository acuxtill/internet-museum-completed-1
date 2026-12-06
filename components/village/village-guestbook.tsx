'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { LevelBadge, PixelAvatar } from '@/components/pixel-avatar'
import { avatarFromName } from '@/lib/avatar'
import { deleteGuestbook, postGuestbook, useGuestbookFeed } from '@/lib/guestbook-feed'
import { usePersistentStore } from '@/lib/persistent-store'
import { profileStore, type GuestbookEntry } from '@/lib/stores'
import { cn } from '@/lib/utils'

/**
 * 마을(메인) 화면의 모두의 방명록.
 *  - GuestbookTicker: 마을 위 전광판에 최근 방명록이 흘러가고, 오른쪽 [✎ 방명록]으로 창을 연다
 *  - GuestbookSide: 아주 넓은 화면의 오른쪽 메신저 아래 작은 창
 */

const OPEN_EVENT = 'inf:open-guestbook'
const PROMO = '★ 현재 접속자 1,024명 ★ 오늘의 인기 방제: "심심한 사람 들어와" ★ 新 플래시 게임 업데이트 ★ 도토리 2배 이벤트 진행중 ★'

function Face({ entry, className }: { entry: GuestbookEntry; className?: string }) {
  return <PixelAvatar value={entry.avatar ?? avatarFromName(entry.name)} className={className} title={`${entry.name}님의 캐릭터`} />
}

function ago(iso: string) {
  const minutes = Math.floor((Date.now() - new Date(iso).getTime()) / 60000)
  if (minutes < 1) return '방금'
  if (minutes < 60) return `${minutes}분 전`
  if (minutes < 60 * 24) return `${Math.floor(minutes / 60)}시간 전`
  if (minutes < 60 * 24 * 30) return `${Math.floor(minutes / 60 / 24)}일 전`
  const d = new Date(iso)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
}

export function GuestbookTicker() {
  const { entries } = useGuestbookFeed()
  const [open, setOpen] = useState(false)
  const latest = entries.slice(0, 8)
  const length = latest.reduce((sum, e) => sum + e.name.length + Math.min(e.message.length, 40) + 6, PROMO.length)

  useEffect(() => {
    const show = () => setOpen(true)
    window.addEventListener(OPEN_EVENT, show)
    return () => window.removeEventListener(OPEN_EVENT, show)
  }, [])

  return (
    <div className="relative">
      <div className="flex border-x-2 border-phosphor/50 bg-black font-pixel text-lg text-aqua">
        <div className="min-w-0 flex-1 overflow-hidden py-1" aria-hidden="true">
          <p className="marquee hover:[animation-play-state:paused]" style={{ animationDuration: `${Math.max(16, Math.round(length * 0.22))}s` }}>
            <span className="text-warn">♡ 모두의 방명록 ♡</span>
            {latest.map((entry) => (
              <span key={entry.id} className="ml-6 inline-flex items-center gap-1 align-middle">
                <Face entry={entry} className="inline-block h-4 w-4" />
                <LevelBadge level={entry.level} className="inline-block h-4 w-4" />
                <span className="text-foreground">{entry.name}</span>
                <span className="text-foreground/40">:</span>
                <span>{entry.message.length > 40 ? `${entry.message.slice(0, 40)}…` : entry.message.replace(/\n/g, ' ')}</span>
              </span>
            ))}
            <span className="ml-6">{PROMO}</span>
          </p>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="village-guestbook"
          onClick={() => setOpen((value) => !value)}
          className={cn(
            'shrink-0 border-l-2 border-phosphor/50 px-3 text-lg outline-none transition-colors focus-visible:bg-phosphor focus-visible:text-black',
            open ? 'bg-phosphor text-black' : 'text-phosphor hover:bg-phosphor hover:text-black',
          )}
        >
          ✎ 방명록
        </button>
      </div>
      {open && <GuestbookWindow onClose={() => setOpen(false)} />}
    </div>
  )
}

function GuestbookWindow({ onClose }: { onClose: () => void }) {
  const { entries, online, isMine } = useGuestbookFeed()
  const [profile] = usePersistentStore(profileStore)
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const messageRef = useRef<HTMLInputElement>(null)
  const shownName = name || profile.name

  useEffect(() => {
    messageRef.current?.focus({ preventScroll: true })
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setSending(true)
    const problem = await postGuestbook(shownName, message)
    setSending(false)
    setError(problem ?? '')
    if (!problem) setMessage('')
  }

  return (
    <section
      id="village-guestbook"
      role="dialog"
      aria-label="모두의 방명록"
      className="toast-in absolute inset-x-0 top-full z-30 font-sans sm:left-auto sm:right-0 sm:w-[24rem]"
    >
      <div className="win-bevel bg-win p-[3px] text-black shadow-[4px_4px_0_rgba(0,0,0,.6)]">
        <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#000080] to-[#1084d0] px-1.5 py-[3px] text-white">
          <p className="truncate text-[12px] font-bold">모두의 방명록 - 하늘이네 홈피</p>
          <button type="button" onClick={onClose} aria-label="방명록 닫기" className="win-bevel grid h-5 w-5 shrink-0 place-items-center bg-win text-[11px] font-bold text-black active:win-inset">
            ×
          </button>
        </div>

        <ul className="win-inset m-1 max-h-52 space-y-1 overflow-y-auto bg-white p-1 text-[12px]" aria-label="최근 방명록">
          {entries.slice(0, 20).map((entry) => (
            <li key={entry.id} className="flex gap-1.5 border-b border-dotted border-[#c0c0c0] pb-1 last:border-0">
              <Face entry={entry} className="mt-0.5 h-7 w-7 shrink-0 border border-[#c0c0c0]" />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 text-[11px] text-[#000080]">
                  <LevelBadge level={entry.level} className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate font-bold">{entry.name}</span>
                  {isMine(entry) && <span className="shrink-0 text-[#c0392b]">(나)</span>}
                  <span className="ml-auto shrink-0 text-[10px] text-[#808080]">{ago(entry.createdAt)}</span>
                  {isMine(entry) && (
                    <button
                      type="button"
                      onClick={async () => setError((await deleteGuestbook(entry)) ?? '')}
                      className="shrink-0 text-[10px] text-[#c0392b] underline"
                      aria-label={`${entry.name}님의 방명록 삭제`}
                    >
                      삭제
                    </button>
                  )}
                </p>
                <p className="whitespace-pre-wrap break-words leading-snug">{entry.message}</p>
              </div>
            </li>
          ))}
        </ul>

        <form onSubmit={submit} className="space-y-1 px-1 pb-1" aria-label="방명록 쓰기">
          <div className="flex items-center gap-1">
            <Link href="/archive" title="캐릭터 꾸미기" className="shrink-0">
              <PixelAvatar value={profile.avatar} className="h-8 w-8 border border-[#808080]" title="내 픽셀 캐릭터 (누르면 꾸미기)" />
            </Link>
            <input
              value={shownName}
              onChange={(event) => setName(event.target.value)}
              maxLength={16}
              placeholder="닉네임"
              aria-label="닉네임"
              className="win-inset h-8 w-24 min-w-0 bg-white px-1.5 text-[12px] outline-none"
            />
            <input
              ref={messageRef}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={200}
              placeholder="한마디 남기기~"
              aria-label="방명록 내용"
              className="win-inset h-8 min-w-0 flex-1 bg-white px-1.5 text-[12px] outline-none"
            />
            <button type="submit" disabled={sending} className="win-bevel h-8 shrink-0 bg-win px-2 text-[12px] active:win-inset disabled:text-[#808080]">
              {sending ? '..' : '남기기'}
            </button>
          </div>
          <p className="flex items-center justify-between gap-2 text-[11px]">
            <span role="alert" className={error ? 'text-[#c0392b]' : 'text-[#606060]'}>
              {error || (online ? '다른 방문자에게도 보여요' : '')}
            </span>
            <Link href="/homepage" className="shrink-0 text-[#000080] underline underline-offset-2">
              홈피에서 크게 보기 →
            </Link>
          </p>
        </form>
      </div>
    </section>
  )
}

/** 넓은 화면 오른쪽: 메신저 아래 작은 방명록 창 (누르면 전광판 쪽 방명록 창이 열린다) */
export function GuestbookSide() {
  const { entries } = useGuestbookFeed()
  return (
    <section aria-label="모두의 방명록 미리보기" className="win-bevel w-full max-w-[200px] bg-win text-black">
      <p className="bg-gradient-to-r from-[#0a246a] to-[#3a6ea5] px-1.5 py-0.5 text-[11px] font-bold text-white">방명록</p>
      <div className="p-1.5">
        <ul className="win-inset space-y-1 bg-white p-1">
          {entries.slice(0, 4).map((entry) => (
            <li key={entry.id} className="flex gap-1 text-[11px]">
              <Face entry={entry} className="h-5 w-5 shrink-0" />
              <span className="min-w-0">
                <span className="flex items-center gap-0.5 font-bold text-[#0a246a]">
                  <LevelBadge level={entry.level} className="h-3 w-3 shrink-0" />
                  <span className="truncate">{entry.name}</span>
                </span>
                <span className="line-clamp-2 break-words text-[10px] leading-tight opacity-80">{entry.message}</span>
              </span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
          className="win-bevel mt-1.5 min-h-7 w-full bg-win text-[11px] active:win-inset"
        >
          ✎ 글 남기기
        </button>
      </div>
    </section>
  )
}
