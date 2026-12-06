import { DEFAULT_AVATAR, fromLegacyAvatar } from './avatar'
import { createPersistentStore } from './persistent-store'
import { BOOT_SEEN_KEY } from './site'

export type GuestbookEntry = {
  id: string
  name: string
  message: string
  createdAt: string
  /** 픽셀 캐릭터 (lib/avatar). 예전 글에는 없다 */
  avatar?: number
  /** 남길 때의 레벨 배지: RANKS 순번 + 1, 0이면 배지 없음 */
  level?: number
}

export type ChatMessage = {
  id: string
  nickname: string
  text: string
  createdAt: string
  kind: 'user' | 'bot' | 'system'
}

export type BlogComment = {
  id: string
  name: string
  text: string
  createdAt: string
}

export type HomepageStats = {
  today: number
  total: number
  date: string
  mood: string
}

export type MemoryPeriod = '2000-2005' | '2006-2010' | '2011-2015' | 'unknown'

export const guestbookStore = createPersistentStore<GuestbookEntry[]>('inf:guestbook:v1', [])
/** 일촌들 홈피 방명록 (홈피 주인 id → 방명록) */
export const friendGuestbookStore = createPersistentStore<Record<string, GuestbookEntry[]>>('inf:friend-guestbook:v1', {})
export const chatStore = createPersistentStore<ChatMessage[]>('inf:chat:v1', [])
export const chatNicknameStore = createPersistentStore<string>('inf:chat-nick:v1', '')
export const blogCommentStore = createPersistentStore<Record<string, BlogComment[]>>('inf:blog-comments:v1', {})
export const homepageStore = createPersistentStore<HomepageStats>('inf:homepage:v1', {
  today: 6,
  total: 1237,
  date: '',
  mood: 'happy',
})
export const uccStore = createPersistentStore<string[]>('inf:ucc-recommend:v1', [])
export const gameStore = createPersistentStore<{
  typingBest: number | null
  quizBest: number | null
  /** 아래 기록은 나중에 추가돼서 예전에 저장된 값에는 없을 수 있다 */
  moleBest?: number | null
  mineBest?: number | null
  memoryBest?: number | null
  sichuanBest?: number | null
}>(
  'inf:games:v1',
  { typingBest: null, quizBest: null },
)
export const memoryStore = createPersistentStore<MemoryPeriod | null>('inf:memory:v1', null)
export const settingsStore = createPersistentStore<{ fx: boolean }>('inf:settings:v1', { fx: true })
/** 첫 방문 안내 쪽지를 닫았는지 */
export const welcomeNoteStore = createPersistentStore<boolean>('inf:welcome-note:v1', false)
export const endingStore = createPersistentStore<{ seen: boolean }>('inf:ending:v1', { seen: false })
/** 부팅(접속) 연출을 한 번 끝까지 봤는지. 본 사람은 다음부터 바로 마을로 간다 (/?boot 로 다시 볼 수 있음) */
export const bootSeenStore = createPersistentStore<boolean>(BOOT_SEEN_KEY, false)

/** 마을 방명록에 쓰는 내 닉네임 + 픽셀 캐릭터 (lib/avatar 숫자) */
export const profileStore = createPersistentStore<{ name: string; avatar: number }>('inf:profile:v2', { name: '', avatar: DEFAULT_AVATAR })

// 캐릭터 선택지가 늘기 전(v1)에 꾸민 캐릭터를 한 번 옮겨 온다
if (typeof window !== 'undefined') {
  try {
    const old = window.localStorage.getItem('inf:profile:v1')
    if (old && !window.localStorage.getItem('inf:profile:v2')) {
      const parsed = JSON.parse(old) as { name?: string; avatar?: number }
      window.localStorage.setItem('inf:profile:v2', JSON.stringify({ name: parsed.name ?? '', avatar: fromLegacyAvatar(Number(parsed.avatar) || 0) }))
    }
    window.localStorage.removeItem('inf:profile:v1')
  } catch {}
}
/** 마을 화면의 모두의 방명록: 서버가 꺼져 있을 때 내 브라우저에만 남는 글 */
export const villageGuestbookStore = createPersistentStore<GuestbookEntry[]>('inf:village-guestbook:v1', [])
/** 모두의 방명록에서 내가 쓴 글을 지울 때 쓰는 열쇠와 내 글 id. 기록을 초기화해도 남긴다 */
export const sharedGuestbookStore = createPersistentStore<{ token: string; mine: string[] }>('inf:shared-guestbook:v1', { token: '', mine: [] })
