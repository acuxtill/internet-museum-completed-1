'use client'

import { useEffect, useMemo, useSyncExternalStore } from 'react'
import { archiveStore, discover } from './archive-store'
import { SEED_GUESTBOOK } from './data/homepage'
import { levelOf } from './data/ranks'
import { makeId, usePersistentStore } from './persistent-store'
import { guestbookStore, profileStore, sharedGuestbookStore, type GuestbookEntry } from './stores'

/**
 * 하늘이 홈피의 "모두의 방명록" 데이터를 마을 화면과 미니홈피가 함께 쓴다.
 * 서버(/api/guestbook)가 켜져 있으면 다른 방문자 글까지, 꺼져 있으면 내 브라우저 글 + 예전 손님 글만.
 */

type Shared = { status: 'idle' | 'loading' | 'on' | 'off'; entries: GuestbookEntry[]; loadedAt: number }

let shared: Shared = { status: 'idle', entries: [], loadedAt: 0 }
const listeners = new Set<() => void>()
const setShared = (next: Partial<Shared>) => {
  shared = { ...shared, ...next }
  listeners.forEach((listener) => listener())
}
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
const SERVER: Shared = { status: 'idle', entries: [], loadedAt: 0 }

/** 30초 안에 이미 불러왔으면 다시 부르지 않는다 */
function load() {
  if (shared.status === 'loading' || Date.now() - shared.loadedAt < 30_000) return
  setShared({ status: 'loading' })
  fetch('/api/guestbook')
    .then((res) => res.json())
    .then((data: { enabled?: boolean; entries?: GuestbookEntry[] }) =>
      setShared({ status: data.enabled ? 'on' : 'off', entries: data.entries ?? [], loadedAt: Date.now() }),
    )
    .catch(() => setShared({ status: 'off', entries: [], loadedAt: Date.now() }))
}

function newToken() {
  const bytes = new Uint8Array(16)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

/** 글 남기기. 실패하면 보여 줄 문구, 성공하면 null */
export async function postGuestbook(name: string, message: string): Promise<string | null> {
  const trimmedName = name.trim().slice(0, 16)
  const trimmedMessage = message.trim().slice(0, 200)
  if (!trimmedName || !trimmedMessage) return '이름과 내용을 모두 입력해 주세요 ^^;'
  profileStore.set((prev) => ({ ...prev, name: trimmedName }))
  const extra = { avatar: profileStore.get().avatar, level: levelOf(archiveStore.get().length) }

  if (shared.status === 'on') {
    const keyring = sharedGuestbookStore.get()
    const token = keyring.token || newToken()
    try {
      const res = await fetch('/api/guestbook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: trimmedName, message: trimmedMessage, token, ...extra }),
      })
      const data = (await res.json()) as { entry?: GuestbookEntry; error?: string }
      if (!res.ok || !data.entry) return data.error ?? '방명록을 남기지 못했어요.'
      const entry = data.entry
      sharedGuestbookStore.set((prev) => ({ token, mine: [...prev.mine, entry.id].slice(-100) }))
      setShared({ entries: [entry, ...shared.entries] })
    } catch {
      return '방명록 서버에 연결하지 못했어요. 잠시 후 다시 남겨 주세요.'
    }
  } else {
    guestbookStore.set((prev) => [...prev, { id: makeId(), name: trimmedName, message: trimmedMessage, createdAt: new Date().toISOString(), ...extra }])
  }
  discover('guestbook-post')
  return null
}

/** 내 글 지우기. 실패하면 문구 */
export async function deleteGuestbook(entry: GuestbookEntry): Promise<string | null> {
  if (guestbookStore.get().some((item) => item.id === entry.id)) {
    guestbookStore.set((prev) => prev.filter((item) => item.id !== entry.id))
    return null
  }
  try {
    const res = await fetch('/api/guestbook', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: entry.id, token: sharedGuestbookStore.get().token }),
    })
    if (!res.ok && res.status !== 404) throw new Error()
    setShared({ entries: shared.entries.filter((item) => item.id !== entry.id) })
    sharedGuestbookStore.set((prev) => ({ ...prev, mine: prev.mine.filter((id) => id !== entry.id) }))
    return null
  } catch {
    return '지금은 지울 수 없어요. 잠시 후 다시 해 주세요.'
  }
}

/** 최신 글부터: 다른 방문자 글(서버) + 내 브라우저 글, 그 뒤에 예전 손님 글 */
export function useGuestbookFeed() {
  const state = useSyncExternalStore(subscribe, () => shared, () => SERVER)
  const [local] = usePersistentStore(guestbookStore)
  const [keyring] = usePersistentStore(sharedGuestbookStore)
  useEffect(load, [])

  return useMemo(() => {
    const localIds = new Set(local.map((entry) => entry.id))
    const mine = new Set([...keyring.mine, ...localIds])
    const entries = [...local, ...(state.status === 'on' ? state.entries : [])]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .concat([...SEED_GUESTBOOK].reverse())
    return { status: state.status, online: state.status === 'on', entries, isMine: (entry: GuestbookEntry) => mine.has(entry.id) }
  }, [state, local, keyring])
}
