'use client'

import { useEffect, useState, type KeyboardEvent } from 'react'
import { Archive, Disc3, Globe, Home, Monitor, type LucideIcon } from 'lucide-react'
import { useArchive } from '@/lib/archive-store'
import { useGlitchNavigate } from '@/lib/glitch'
import { cn } from '@/lib/utils'

/**
 * 넓은 화면에서 마을 양옆의 빈 공간을 채우는 2000년대 데스크톱 소품들.
 * 왼쪽: 바탕화면 아이콘 + 실시간 급상승 검색어
 * 오른쪽: 메신저 친구 목록 + 가짜 배너 + 투표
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
        <SearchRanking />
      </aside>
      <aside
        aria-label="메신저와 광고"
        className="fixed inset-y-0 right-0 z-10 hidden w-[calc((100vw-72rem)/2)] flex-col items-center gap-5 overflow-y-auto px-3 py-6 [scrollbar-width:none] min-[1400px]:flex"
      >
        <Messenger />
        <FakeBanner />
        <Poll />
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
/* 실시간 급상승 검색어                                                   */
/* ------------------------------------------------------------------ */

const SEARCH_POOL = [
  '얼짱 각도',
  '도토리 충전',
  '버디버디 대화명',
  '미니홈피 BGM 순위',
  '타자연습 500타',
  '엽기 플래시',
  '지식인 내공 100',
  '스티커사진 포즈',
  'MP3 128MB',
  '문자 요금제',
  '귀신 사진 합성',
  '반사 무한반사',
  '이모티콘 모음',
  '인터넷 소설',
]

type Move = 'up' | 'down' | 'new' | 'same'

function SearchRanking() {
  const [list, setList] = useState<{ term: string; move: Move }[]>(() => SEARCH_POOL.slice(0, 10).map((term) => ({ term, move: 'same' })))

  useEffect(() => {
    const id = window.setInterval(() => {
      setList((prev) => {
        const next = prev.map((item) => ({ ...item, move: 'same' as Move }))
        const i = Math.floor(Math.random() * (next.length - 1))
        ;[next[i], next[i + 1]] = [
          { ...next[i + 1], move: 'up' },
          { ...next[i], move: 'down' },
        ]
        if (Math.random() < 0.3) {
          const unused = SEARCH_POOL.filter((term) => !next.some((item) => item.term === term))
          if (unused.length) next[next.length - 1] = { term: unused[Math.floor(Math.random() * unused.length)], move: 'new' }
        }
        return next
      })
    }, 3500)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section aria-label="실시간 급상승 검색어" className="w-full max-w-[200px] border border-phosphor/40 bg-black/70">
      <p className="border-b border-phosphor/30 bg-phosphor/10 px-2 py-1 font-pixel text-sm text-phosphor [word-break:keep-all] min-[1680px]:text-base">
        <span className="hidden min-[1680px]:inline">실시간 </span>급상승 검색어
      </p>
      <ol className="px-2 py-1.5 text-[11px]">
        {list.map((item, index) => (
          <li key={item.term} className="flex items-center gap-1.5 py-[3px]">
            <span className={cn('w-4 shrink-0 text-right font-bold', index < 3 ? 'text-warn' : 'text-foreground/50')}>{index + 1}</span>
            <span className="min-w-0 flex-1 truncate text-foreground/90">{item.term}</span>
            <span
              className={cn(
                'shrink-0 text-[10px]',
                item.move === 'up' && 'text-error',
                item.move === 'down' && 'text-aqua',
                item.move === 'new' && 'font-bold text-warn',
                item.move === 'same' && 'text-foreground/30',
              )}
            >
              {item.move === 'up' ? '▲' : item.move === 'down' ? '▼' : item.move === 'new' ? 'NEW' : '-'}
            </span>
          </li>
        ))}
      </ol>
    </section>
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
  const [request, setRequest] = useState(false)
  const online = FRIENDS.filter((friend) => friend.status !== '오프라인').length

  useEffect(() => {
    const id = window.setTimeout(() => setRequest(true), 20000)
    return () => window.clearTimeout(id)
  }, [])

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
        {request && (
          <div role="status" className="win-inset mt-1.5 bg-[#ffffe1] p-1.5 text-[11px]">
            <p>
              <b>★별★</b>님이 대화를 요청했습니다.
            </p>
            <div className="mt-1 flex justify-end gap-1">
              <button type="button" onClick={() => navigate('/chat')} className="win-bevel bg-win px-2 text-[11px] active:win-inset">
                수락
              </button>
              <button type="button" onClick={() => setRequest(false)} className="win-bevel bg-win px-2 text-[11px] active:win-inset">
                거절
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 2004년식 가짜 배너 (외부 링크 없음)                                     */
/* ------------------------------------------------------------------ */

const BANNER_FRAMES = [
  { top: '★축★', main: '축하합니다!', bg: '#ff2d55', fg: '#fff200' },
  { top: '당신은', main: '1,000,000\n번째 방문자!', bg: '#1e3cff', fg: '#ffffff' },
  { top: '지금 바로', main: '클릭!!\n경품 수령', bg: '#00b140', fg: '#fff200' },
]

function FakeBanner() {
  const [frame, setFrame] = useState(0)
  const [caught, setCaught] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => setFrame((value) => (value + 1) % BANNER_FRAMES.length), 900)
    return () => window.clearInterval(id)
  }, [])
  useEffect(() => {
    if (!caught) return
    const id = window.setTimeout(() => setCaught(false), 3500)
    return () => window.clearTimeout(id)
  }, [caught])

  const current = BANNER_FRAMES[frame]
  return (
    <div className="w-full max-w-[200px]">
      <button
        type="button"
        onClick={() => setCaught(true)}
        className="relative grid h-44 w-full place-items-center overflow-hidden border-4 border-double border-white/80 p-2 text-center [word-break:keep-all]"
        style={{ background: current.bg, color: current.fg }}
        aria-label="2004년식 가짜 당첨 배너 (누르면 무슨 일이 일어날까요?)"
      >
        {caught ? (
          <span className="font-pixel text-xl leading-tight text-white [text-shadow:2px_2px_0_#000] min-[1680px]:text-2xl">
            낚였다!
            <br />
            ㅋㅋㅋ
            <span className="mt-2 block font-sans text-[11px] leading-snug">그 시절 이런 배너는 누르면 안 됐어요</span>
          </span>
        ) : (
          <span className="whitespace-pre-line">
            <span className="blink block font-pixel text-lg">{current.top}</span>
            <span className="block font-pixel text-base leading-tight [text-shadow:2px_2px_0_rgba(0,0,0,.45)] min-[1680px]:text-2xl">{current.main}</span>
          </span>
        )}
      </button>
      <p className="mt-1 text-center text-[10px] leading-tight text-foreground/40">※ 2004년식 가짜 배너</p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 투표                                                               */
/* ------------------------------------------------------------------ */

function Poll() {
  const [vote, setVote] = useState<'jjajang' | 'jjamppong' | null>(null)
  const base = { jjajang: 1284, jjamppong: 1197 }
  const counts = { jjajang: base.jjajang + (vote === 'jjajang' ? 1 : 0), jjamppong: base.jjamppong + (vote === 'jjamppong' ? 1 : 0) }
  const total = counts.jjajang + counts.jjamppong
  const options = [
    { id: 'jjajang' as const, label: '짜장' },
    { id: 'jjamppong' as const, label: '짬뽕' },
  ]
  return (
    <section aria-label="오늘의 투표" className="w-full max-w-[200px] border border-warn/40 bg-black/70 p-2 [word-break:keep-all]">
      <p className="font-pixel text-base text-warn">오늘의 투표</p>
      <p className="mb-1.5 text-[11px] text-foreground/80">평생 하나만 먹는다면?</p>
      <div className="grid gap-1">
        {options.map((option) => {
          const percent = Math.round((counts[option.id] / total) * 100)
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setVote(option.id)}
              aria-pressed={vote === option.id}
              className={cn('relative overflow-hidden border px-2 py-1 text-left text-[11px]', vote === option.id ? 'border-warn text-warn' : 'border-foreground/20 text-foreground/80 hover:border-warn/60')}
            >
              {vote && <span className="absolute inset-y-0 left-0 bg-warn/15" style={{ width: `${percent}%` }} aria-hidden="true" />}
              <span className="relative flex justify-between">
                <span>{option.label}</span>
                {vote && <span>{percent}%</span>}
              </span>
            </button>
          )
        })}
      </div>
      <p className="mt-1 text-[10px] text-foreground/40">{vote ? `총 ${total.toLocaleString()}명 참여` : '누르면 결과 공개'}</p>
    </section>
  )
}
