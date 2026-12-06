'use client'

import { useState, type KeyboardEvent } from 'react'
import { Archive, Disc3, Globe, Home, Monitor, type LucideIcon } from 'lucide-react'
import { useArchive } from '@/lib/archive-store'
import { useGlitchNavigate } from '@/lib/glitch'
import { cn } from '@/lib/utils'
import { GuestbookSide } from './village-guestbook'

/**
 * 넓은 화면에서 마을 양옆의 빈 공간을 채우는 2000년대 데스크톱 소품들.
 * 왼쪽: 바탕화면 아이콘
 * 오른쪽: 메신저 친구 목록 + 모두의 방명록
 * (마을의 기록 수집에 집중하도록 움직이는 배너·검색어·투표는 뺐다)
 * 1400px보다 좁으면 숨긴다.
 */
export function VillageSides() {
  return (
    <>
      <aside
        aria-label="바탕화면"
        className="fixed inset-y-0 left-0 z-10 hidden w-[calc((100vw-72rem)/2)] flex-col items-center gap-6 overflow-y-auto px-3 py-6 [scrollbar-width:none] min-[1400px]:flex"
      >
        <DesktopIcons />
      </aside>
      <aside
        aria-label="메신저"
        className="fixed inset-y-0 right-0 z-10 hidden w-[calc((100vw-72rem)/2)] flex-col items-center gap-5 overflow-y-auto px-3 py-6 [scrollbar-width:none] min-[1400px]:flex"
      >
        <Messenger />
        <GuestbookSide />
      </aside>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* 바탕화면 아이콘                                                       */
/* ------------------------------------------------------------------ */

type DesktopIcon = { label: string; href: string; icon: LucideIcon; color: string }

function DesktopIcons() {
  const navigate = useGlitchNavigate()
  const { count } = useArchive()
  const [selected, setSelected] = useState<string | null>(null)
  const icons: DesktopIcon[] = [
    { label: '내 컴퓨터', href: '/memory', icon: Monitor, color: '#a6caf0' },
    { label: '인터넷', href: '/timeline', icon: Globe, color: '#3fd8d8' },
    { label: '내 미니홈피', href: '/homepage', icon: Home, color: '#ffd23f' },
    { label: 'BGM.mp3', href: '/music', icon: Disc3, color: '#ff8fb1' },
    { label: `휴지통 (${count})`, href: '/archive', icon: Archive, color: '#c0c0c0' },
  ]
  const open = (href: string) => navigate(href)
  const onKeyDown = (event: KeyboardEvent, href: string) => {
    if (event.key === 'Enter') open(href)
  }

  return (
    <div className="w-full max-w-[200px]">
      <ul className="grid gap-3" onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setSelected(null)}>
        {icons.map((item) => {
          const Icon = item.icon
          const active = selected === item.href
          return (
            <li key={item.href} className="flex justify-center">
              <button
                type="button"
                onClick={() => setSelected(item.href)}
                onDoubleClick={() => open(item.href)}
                onKeyDown={(event) => onKeyDown(event, item.href)}
                className="group flex w-24 flex-col items-center gap-1 outline-none"
                aria-label={`${item.label} 열기 (더블클릭 또는 Enter)`}
              >
                <span
                  className={cn('grid h-12 w-12 place-items-center border border-white/10 bg-black/60 transition-colors', active && 'border-[#3a6ea5] bg-[#0a246a]/70')}
                  style={{ color: item.color }}
                >
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <span
                  className={cn(
                    'px-1 text-center text-[11px] leading-tight text-white [text-shadow:1px_1px_0_#000]',
                    active ? 'bg-[#0a246a] outline outline-1 outline-dotted outline-white/70' : 'group-hover:bg-white/10',
                  )}
                >
                  {item.label}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <p className="mt-3 text-center font-pixel text-sm text-foreground/40">더블클릭해서 열기</p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 메신저 친구 목록                                                       */
/* ------------------------------------------------------------------ */

const FRIENDS: { name: string; status: '온라인' | '다른 용무 중' | '자리 비움' | '오프라인'; mood: string; href: string }[] = [
  { name: '철수', status: '온라인', mood: 'Lv.47 찍음 ㅋㅋ', href: '/chat' },
  { name: '★별★', status: '온라인', mood: '얼짱카페 정모 ㄱㄱ', href: '/chat' },
  { name: '영희', status: '다른 용무 중', mood: '영희♡하늘 4ever', href: '/homepage' },
  { name: '민수', status: '자리 비움', mood: '귀찮음', href: '/chat' },
  { name: '지은언니', status: '오프라인', mood: '기말 3개 남음..', href: '/homepage' },
]

const STATUS_COLOR: Record<(typeof FRIENDS)[number]['status'], string> = {
  온라인: '#2ecc71',
  '다른 용무 중': '#e74c3c',
  '자리 비움': '#f1c40f',
  오프라인: '#95a5a6',
}

function Messenger() {
  const navigate = useGlitchNavigate()
  const online = FRIENDS.filter((friend) => friend.status !== '오프라인').length

  return (
    <section aria-label="메신저 친구 목록" className="win-bevel w-full max-w-[200px] bg-win text-black">
      <div className="flex items-center justify-between bg-gradient-to-r from-[#0a246a] to-[#3a6ea5] px-1.5 py-0.5 text-[11px] font-bold text-white">
        <span>메신저</span>
        <span aria-hidden="true" className="flex gap-0.5">
          {['_', '□', '×'].map((mark) => (
            <span key={mark} className="win-bevel grid h-3.5 w-3.5 place-items-center bg-win text-[9px] leading-none text-black">
              {mark}
            </span>
          ))}
        </span>
      </div>
      <div className="p-1.5">
        <p className="truncate text-[11px]">
          <span className="font-bold">하늘이</span> <span className="text-[#2e7d32]">(온라인)</span>
        </p>
        <div className="win-inset mt-1 bg-white p-1">
          <p className="text-[11px] font-bold text-[#0a246a]">
            ▼ 친구 ({online}/{FRIENDS.length})
          </p>
          <ul>
            {FRIENDS.map((friend) => (
              <li key={friend.name}>
                <button
                  type="button"
                  onClick={() => navigate(friend.href)}
                  className={cn('block w-full px-1 py-0.5 text-left hover:bg-[#0a246a] hover:text-white', friend.status === '오프라인' && 'text-[#888]')}
                  title={`${friend.name} (${friend.status}) - ${friend.href === '/chat' ? '채팅방' : '미니홈피'}으로 가기`}
                >
                  <span className="flex items-center gap-1 text-[11px]">
                    <span className="block h-2 w-2 shrink-0 rounded-full" style={{ background: STATUS_COLOR[friend.status] }} aria-hidden="true" />
                    <span className="truncate font-bold">{friend.name}</span>
                    <span className="hidden shrink-0 text-[10px] opacity-60 min-[1680px]:inline">({friend.status})</span>
                    <span className="sr-only min-[1680px]:hidden">({friend.status})</span>
                  </span>
                  <span className="block truncate pl-3 text-[10px] opacity-70">{friend.mood}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
