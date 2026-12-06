import { createPersistentStore } from './persistent-store'
import { BOOT_SEEN_KEY } from './site'

export type GuestbookEntry = {
  id: string
  name: string
  message: string
  createdAt: string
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
