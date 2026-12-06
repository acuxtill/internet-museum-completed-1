'use client'

import { useState, type FormEvent } from 'react'
import { LevelBadge, PixelAvatar, levelOf } from '@/components/pixel-avatar'
import { ProfileEditor } from '@/components/profile-editor'
import { discover, useArchive } from '@/lib/archive-store'
import { avatarFromName } from '@/lib/avatar'
import type { OwnerId } from '@/lib/data/homepage'
import { deleteGuestbook, postGuestbook, useGuestbookFeed } from '@/lib/guestbook-feed'
import { makeId, usePersistentStore } from '@/lib/persistent-store'
import { friendGuestbookStore, profileStore, type GuestbookEntry } from '@/lib/stores'

function formatDate(iso: string) {
  const date = new Date(iso)
  const pad = (value: number) => String(value).padStart(2, '0')
  return { day: `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())}`, time: `${pad(date.getHours())}:${pad(date.getMinutes())}` }
}

/**
 * 하늘이 홈피 방명록은 "모두의 방명록"(마을 화면과 같은 데이터, lib/guestbook-feed).
 * 일촌 홈피 방명록은 예전처럼 주인별로 내 브라우저에만 저장.
 */
export function Guestbook({ owner, seeds, onVisit }: { owner: OwnerId; seeds: GuestbookEntry[]; onVisit?: (name: string) => boolean }) {
  const isShared = owner === 'haneul'
  const feed = useGuestbookFeed()
  const [friendEntries, setFriendEntries] = usePersistentStore(friendGuestbookStore)
  const [profile, setProfile] = usePersistentStore(profileStore)
  const { count } = useArchive()
  const online = isShared && feed.online

  const friendList = friendEntries[owner] ?? []
  const setFriendList = (update: (prev: GuestbookEntry[]) => GuestbookEntry[]) => setFriendEntries((prev) => ({ ...prev, [owner]: update(prev[owner] ?? []) }))
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [editing, setEditing] = useState(false)
  const shownName = name || profile.name
  const level = levelOf(count)

  const friendIds = new Set(friendList.map((entry) => entry.id))
  const all = isShared ? feed.entries : [...friendList].reverse().concat([...seeds].reverse())
  const isMine = (entry: GuestbookEntry) => (isShared ? feed.isMine(entry) : friendIds.has(entry.id))

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (isShared) {
      setSending(true)
      const problem = await postGuestbook(shownName, message)
      setSending(false)
      if (problem) {
        setError(problem)
        return
      }
    } else {
      const trimmedName = shownName.trim().slice(0, 16)
      const trimmedMessage = message.trim().slice(0, 200)
      if (!trimmedName || !trimmedMessage) {
        setError('이름과 내용을 모두 입력해 주세요 ^^;')
        return
      }
      setProfile((prev) => ({ ...prev, name: trimmedName }))
      setFriendList((prev) => [
        ...prev,
        { id: makeId(), name: trimmedName, message: trimmedMessage, createdAt: new Date().toISOString(), avatar: profile.avatar, level },
      ])
      discover('guestbook-post')
    }
    setMessage('')
    setError('')
  }

  const remove = async (entry: GuestbookEntry) => {
    if (!isShared) {
      setFriendList((prev) => prev.filter((item) => item.id !== entry.id))
      return
    }
    const problem = await deleteGuestbook(entry)
    if (problem) setError(problem)
  }

  return (
    <div className="space-y-4">
      <form onSubmit={onSubmit} className="border-2 border-dashed border-[#7aa5d6] bg-white p-3" aria-label="방명록 쓰기">
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <p className="text-sm font-bold text-[#0a246a]">{owner === 'haneul' ? '♡ 모두의 방명록 ♡' : '♡ 방명록을 남겨주세요 ♡'}</p>
          {online && <p className="text-[11px] text-[#777]">여기 남긴 글은 다른 방문자에게도 보여요</p>}
        </div>
        <div className="grid gap-2 sm:grid-cols-[auto_140px_1fr]">
          <div className="flex items-end gap-2 sm:flex-col sm:items-center sm:gap-1">
            <div className="relative">
              <PixelAvatar value={profile.avatar} className="h-12 w-12 border border-[#7aa5d6]" title="내 픽셀 캐릭터" />
              <LevelBadge level={level} className="absolute -bottom-1.5 -right-1.5 h-5 w-5" />
            </div>
            <button
              type="button"
              aria-expanded={editing}
              onClick={() => setEditing((value) => !value)}
              className="min-h-7 px-1 text-[11px] text-[#0a246a] underline underline-offset-2"
            >
              {editing ? '꾸미기 닫기' : '캐릭터 꾸미기'}
            </button>
          </div>
          <label className="flex flex-col gap-1 text-xs text-[#333]">
            이름
            <input
              value={shownName}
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
        {editing && <ProfileEditor showName={false} className="mt-2" />}
        <div className="mt-2 flex items-center justify-between gap-2">
          <p role="alert" className="text-xs text-[#c0392b]">
            {error}
          </p>
          <button type="submit" disabled={sending} className="win-bevel min-h-10 shrink-0 bg-win px-4 text-sm text-black active:win-inset disabled:text-[#808080]">
            {sending ? '보내는 중..' : '남기기'}
          </button>
        </div>
      </form>

      {isShared && feed.status === 'loading' && <p className="text-xs text-[#777]">방명록 불러오는 중...</p>}
      <ul className="space-y-2" aria-label="방명록 목록">
        {all.map((entry, index) => {
          const seed = entry.id.startsWith('seed-')
          const own = isMine(entry)
          return (
            <li key={entry.id} className="border border-[#7aa5d6] bg-white">
              <div className="flex items-center justify-between gap-2 bg-[#e8f0fa] px-2 py-1 text-xs text-[#0a246a]">
                <p className="flex min-w-0 items-center gap-1.5">
                  <span className="font-bold">No.{all.length - index}</span>
                  <PixelAvatar value={entry.avatar ?? avatarFromName(entry.name)} className="h-6 w-6 shrink-0 border border-[#c4ced7]" title={`${entry.name}님의 캐릭터`} />
                  <LevelBadge level={entry.level} className="h-4 w-4 shrink-0" />
                  <span className="truncate">
                    {onVisit && seed ? (
                      <button type="button" onClick={() => onVisit(entry.name)} className="hover:underline" title={`${entry.name}님 홈피로 파도타기`}>
                        {entry.name}
                      </button>
                    ) : (
                      entry.name
                    )}
                  </span>
                  {own && <span className="shrink-0 text-[#c0392b]">(나)</span>}
                </p>
                <p className="flex shrink-0 items-center gap-2 text-[#555]">
                  <time dateTime={entry.createdAt}>
                    {formatDate(entry.createdAt).day}
                    <span className="hidden sm:inline"> {formatDate(entry.createdAt).time}</span>
                  </time>
                  {own && (
                    <button type="button" onClick={() => remove(entry)} className="min-h-6 px-1 text-[#c0392b] underline" aria-label={`${entry.name}님의 방명록 삭제`}>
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
