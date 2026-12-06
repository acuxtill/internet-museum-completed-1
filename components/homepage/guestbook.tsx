'use client'

import { useState, type FormEvent } from 'react'
import { discover } from '@/lib/archive-store'
import type { OwnerId } from '@/lib/data/homepage'
import { makeId, usePersistentStore } from '@/lib/persistent-store'
import { friendGuestbookStore, guestbookStore, type GuestbookEntry } from '@/lib/stores'

function formatDate(iso: string) {
  const date = new Date(iso)
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function Guestbook({ owner, seeds, onVisit }: { owner: OwnerId; seeds: GuestbookEntry[]; onVisit?: (name: string) => boolean }) {
  // 하늘이 홈피는 기존 저장소를 그대로 쓰고, 일촌 홈피는 주인별로 따로 저장
  const [mainEntries, setMainEntries] = usePersistentStore(guestbookStore)
  const [friendEntries, setFriendEntries] = usePersistentStore(friendGuestbookStore)
  const entries = owner === 'haneul' ? mainEntries : (friendEntries[owner] ?? [])
  const setEntries = (update: (prev: GuestbookEntry[]) => GuestbookEntry[]) => {
    if (owner === 'haneul') setMainEntries(update)
    else setFriendEntries((prev) => ({ ...prev, [owner]: update(prev[owner] ?? []) }))
  }
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const all = [...entries].reverse().concat([...seeds].reverse())

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedMessage = message.trim()
    if (!trimmedName || !trimmedMessage) {
      setError('이름과 내용을 모두 입력해 주세요 ^^;')
      return
    }
    setEntries((prev) => [
      ...prev,
      { id: makeId(), name: trimmedName.slice(0, 16), message: trimmedMessage.slice(0, 200), createdAt: new Date().toISOString() },
    ])
    setMessage('')
    setError('')
    discover('guestbook-post')
  }

  return (
    <div className="space-y-4">
      <form onSubmit={onSubmit} className="border-2 border-dashed border-[#7aa5d6] bg-white p-3" aria-label="방명록 쓰기">
        <p className="mb-2 text-sm font-bold text-[#0a246a]">♡ 방명록을 남겨주세요 ♡</p>
        <div className="grid gap-2 sm:grid-cols-[140px_1fr]">
          <label className="flex flex-col gap-1 text-xs text-[#333]">
            이름
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={16}
              className="win-inset min-h-10 bg-white px-2 text-sm text-black outline-none"
              placeholder="닉네임"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs text-[#333]">
            내용
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={200}
              rows={2}
              className="win-inset min-h-10 resize-none bg-white px-2 py-1 text-sm text-black outline-none"
              placeholder="ㅎㅇ 퍼가요~"
            />
          </label>
        </div>
        <div className="mt-2 flex items-center justify-between gap-2">
          <p role="alert" className="text-xs text-[#c0392b]">
            {error}
          </p>
          <button type="submit" className="win-bevel min-h-10 bg-win px-4 text-sm text-black active:win-inset">
            남기기
          </button>
        </div>
      </form>

      <ul className="space-y-2" aria-label="방명록 목록">
        {all.map((entry, index) => {
          const own = !entry.id.startsWith('seed-')
          return (
            <li key={entry.id} className="border border-[#7aa5d6] bg-white">
              <div className="flex items-center justify-between gap-2 bg-[#e8f0fa] px-2 py-1 text-xs text-[#0a246a]">
                <p>
                  <span className="font-bold">No.{all.length - index}</span>{' '}
                  {onVisit && !own ? (
                    <button type="button" onClick={() => onVisit(entry.name)} className="hover:underline" title={`${entry.name}님 홈피로 파도타기`}>
                      {entry.name}
                    </button>
                  ) : (
                    entry.name
                  )}
                  {own && <span className="ml-1 text-[#c0392b]">(나)</span>}
                </p>
                <p className="flex items-center gap-2 text-[#555]">
                  <time dateTime={entry.createdAt}>{formatDate(entry.createdAt)}</time>
                  {own && (
                    <button
                      type="button"
                      onClick={() => setEntries((prev) => prev.filter((item) => item.id !== entry.id))}
                      className="min-h-6 px-1 text-[#c0392b] underline"
                      aria-label={`${entry.name}님의 방명록 삭제`}
                    >
                      삭제
                    </button>
                  )}
                </p>
              </div>
              <p className="whitespace-pre-wrap break-words px-3 py-2 text-sm text-black">{entry.message}</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
