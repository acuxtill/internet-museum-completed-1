'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Home, Pause, Play, SkipForward, Undo2 } from 'lucide-react'
import { discover, useDiscoverOnMount } from '@/lib/archive-store'
import { chiptune, useChiptune } from '@/lib/audio/chiptune-player'
import { HOMEPAGES, MOODS, OWNER_BY_NAME, type Friend, type Homepage, type OwnerId, type Photo } from '@/lib/data/homepage'
import { TRACKS } from '@/lib/data/tracks'
import { usePersistentStore } from '@/lib/persistent-store'
import { homepageStore } from '@/lib/stores'
import { cn } from '@/lib/utils'
import { Guestbook } from './guestbook'
import { PHOTO_H, PHOTO_W, PORTRAIT_SIZE, drawPhotoScene, drawPortraitPhoto } from './photo-scenes'

type Tab = 'home' | 'profile' | 'photo' | 'guestbook'
const TABS: { id: Tab; label: string }[] = [
  { id: 'home', label: '홈' },
  { id: 'profile', label: '프로필' },
  { id: 'photo', label: '사진첩' },
  { id: 'guestbook', label: '방명록' },
]

/** 다른 사람 홈피로 이동 시도. 이동했으면 true */
type VisitByName = (name: string) => boolean

function todayKey() {
  const now = new Date()
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`
}

function useVisitorCounter() {
  const [stats, setStats] = usePersistentStore(homepageStore)
  const counted = useRef(false)
  useEffect(() => {
    if (counted.current) return
    counted.current = true
    setStats((prev) => {
      const key = todayKey()
      const today = prev.date === key ? prev.today + 1 : 7
      return { ...prev, date: key, today, total: prev.total + 1 }
    })
  }, [setStats])
  return [stats, setStats] as const
}

/** 이미지 파일이 있으면 이미지, 없으면 코드로 그린 폰카 사진 */
function PhotoImage({ photo, sizes }: { photo: Photo; sizes: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const ctx = ref.current?.getContext('2d')
    if (ctx && !photo.src && photo.scene) drawPhotoScene(ctx, photo.scene)
  }, [photo])
  if (photo.src) return <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" style={{ imageRendering: 'pixelated' }} />
  return (
    <canvas
      ref={ref}
      width={PHOTO_W}
      height={PHOTO_H}
      role="img"
      aria-label={photo.alt}
      className="absolute inset-0 h-full w-full object-cover"
      style={{ imageRendering: 'pixelated' }}
    />
  )
}

function Avatar({ page }: { page: Homepage }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const portrait = 'portrait' in page.avatar ? page.avatar.portrait : null
  useEffect(() => {
    const ctx = ref.current?.getContext('2d')
    if (ctx && portrait) drawPortraitPhoto(ctx, portrait)
  }, [portrait])
  if ('src' in page.avatar) return <Image src={page.avatar.src} alt={`${page.name}의 프로필 사진`} fill sizes="200px" className="object-cover" priority />
  return (
    <canvas
      ref={ref}
      width={PORTRAIT_SIZE}
      height={PORTRAIT_SIZE}
      role="img"
      aria-label={`${page.name}의 프로필 사진`}
      className="absolute inset-0 h-full w-full"
      style={{ imageRendering: 'pixelated' }}
    />
  )
}

function MiniBgm() {
  const player = useChiptune()
  const track = TRACKS[player.trackIndex]
  const toggle = () => {
    chiptune.toggle()
    discover('homepage-bgm')
  }
  return (
    <div className="rounded border border-[#c9d3dc] bg-[#f4f6f8] p-2 text-[#333]">
      <div className="overflow-hidden whitespace-nowrap text-[11px]">
        <p className={cn('inline-block', player.playing && 'marquee')}>
          ♬ {track.title} - {track.artist}
        </p>
      </div>
      <div className="mt-1 flex items-center gap-1">
        <button
          type="button"
          onClick={toggle}
          className="grid h-7 w-7 place-items-center rounded-sm border border-[#b5c0ca] bg-white text-[#555] hover:bg-[#eef3f7]"
          aria-label={player.playing ? 'BGM 일시정지' : 'BGM 재생'}
        >
          {player.playing ? <Pause className="h-3 w-3" aria-hidden="true" /> : <Play className="h-3 w-3" aria-hidden="true" />}
        </button>
        <button
          type="button"
          onClick={() => {
            chiptune.next()
            discover('homepage-bgm')
          }}
          className="grid h-7 w-7 place-items-center rounded-sm border border-[#b5c0ca] bg-white text-[#555] hover:bg-[#eef3f7]"
          aria-label="다음 BGM"
        >
          <SkipForward className="h-3 w-3" aria-hidden="true" />
        </button>
        <div className="ml-1 h-1.5 flex-1 rounded-full bg-[#dde3e8]" aria-hidden="true">
          <div className="h-full rounded-full bg-[#ff8a00]" style={{ width: `${(player.position / player.duration) * 100}%` }} />
        </div>
      </div>
      {!player.supported && <p className="mt-1 text-[10px] text-[#c0392b]">이 브라우저는 소리를 지원하지 않아요</p>}
    </div>
  )
}

function SectionTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-1.5 flex items-end justify-between border-b border-[#d5dde4] pb-1">
      <p className="text-xs font-bold text-[var(--hp-accent)]">{children}</p>
      {right && <span className="text-[11px] text-[#999]">{right}</span>}
    </div>
  )
}

/** 홈피가 있는 사람 이름이면 클릭해서 파도타기 */
function PersonLink({ name, onVisit, children }: { name: string; onVisit: VisitByName; children: ReactNode }) {
  if (!OWNER_BY_NAME[name]) return <>{children}</>
  return (
    <button type="button" onClick={() => onVisit(name)} className="hover:underline" title={`${name}님 홈피로 파도타기`}>
      {children}
    </button>
  )
}

function HomeTab({ page, onOpenPhoto, onVisit }: { page: Homepage; onOpenPhoto: (id: string) => void; onVisit: VisitByName }) {
  const [pyeong, setPyeong] = useState(page.ilchon)
  const [draft, setDraft] = useState('')
  const submit = (event: FormEvent) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    const now = new Date()
    setPyeong((prev) => [
      { name: '나', relation: '방문자', text: text.slice(0, 60), date: `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}` },
      ...prev,
    ])
    setDraft('')
  }
  const recent = page.photos.slice(0, 4)
  return (
    <div className="space-y-4 text-xs text-[#333]">
      <div className="grid gap-4 sm:grid-cols-[1fr_180px]">
        <div>
          <SectionTitle>Updated news</SectionTitle>
          <ul className="space-y-1">
            {page.updates.map((item) => (
              <li key={item.title} className="flex justify-between gap-2">
                <span className="truncate">
                  <span className="text-[#ff8a00]">[{item.board}]</span> {item.title}
                </span>
                <span className="shrink-0 text-[#999]">{item.date}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionTitle>최근 사진</SectionTitle>
          {recent.length === 0 ? (
            <p className="text-[#aaa]">등록된 사진이 없습니다.</p>
          ) : (
            <ul className="grid grid-cols-2 gap-1">
              {recent.map((photo) => (
                <li key={photo.id}>
                  <button
                    type="button"
                    onClick={() => onOpenPhoto(photo.id)}
                    className="relative block aspect-[4/3] w-full overflow-hidden border border-[#d5dde4] bg-[#eee]"
                    aria-label={`사진첩에서 ${photo.title} 보기`}
                  >
                    <PhotoImage photo={photo} sizes="90px" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div>
        <SectionTitle right={`${pyeong.length}개`}>일촌평</SectionTitle>
        <form onSubmit={submit} className="mb-2 flex gap-1">
          <label htmlFor="ilchon-pyeong" className="sr-only">
            일촌평 쓰기
          </label>
          <input
            id="ilchon-pyeong"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={60}
            placeholder="일촌평을 남겨주세요"
            className="min-h-8 min-w-0 flex-1 border border-[#c9d3dc] bg-white px-2 text-xs text-black outline-none focus:border-[var(--hp-accent)]"
          />
          <button type="submit" className="min-h-8 shrink-0 border border-[#c9d3dc] bg-[#f4f6f8] px-3 text-xs text-[#555] hover:bg-[#e6edf3]">
            확인
          </button>
        </form>
        <ul className="space-y-1">
          {pyeong.map((item, index) => (
            <li key={`${item.name}-${index}`} className="flex gap-1 leading-relaxed">
              <span className="text-[#bbb]">·</span>
              <span className="min-w-0 flex-1 break-words">
                {item.text}{' '}
                <span className="text-[var(--hp-accent)]">
                  ({item.relation}{' '}
                  <PersonLink name={item.name} onVisit={onVisit}>
                    {item.name}
                  </PersonLink>
                  )
                </span>{' '}
                <span className="text-[#aaa]">{item.date}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function ProfileTab({ page }: { page: Homepage }) {
  return (
    <div className="text-xs text-[#333]">
      <SectionTitle>{page.qnaTitle}</SectionTitle>
      <dl className="divide-y divide-dotted divide-[#cfd8e0]">
        {page.qna.map(([q, a]) => (
          <div key={q} className="grid grid-cols-[88px_1fr] gap-2 py-1.5">
            <dt className="text-[var(--hp-accent)]">{q}</dt>
            <dd className="whitespace-pre-line break-words">{a}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function PhotoTab({ page, selectedId, onSelect, onVisit }: { page: Homepage; selectedId: string; onSelect: (id: string) => void; onVisit: VisitByName }) {
  const folders = ['전체', ...Array.from(new Set(page.photos.map((photo) => photo.folder)))]
  const [folder, setFolder] = useState('전체')
  const [extraComments, setExtraComments] = useState<Record<string, { name: string; text: string }[]>>({})
  const [draft, setDraft] = useState('')
  const list = folder === '전체' ? page.photos : page.photos.filter((photo) => photo.folder === folder)
  const photo = list.find((item) => item.id === selectedId) ?? list[0]

  if (!photo) return <p className="text-xs text-[#aaa]">등록된 사진이 없습니다.</p>

  const index = list.indexOf(photo)
  const comments = [...photo.comments, ...(extraComments[photo.id] ?? [])]
  const move = (step: number) => onSelect(list[(index + step + list.length) % list.length].id)
  const addComment = (event: FormEvent) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    setExtraComments((prev) => ({ ...prev, [photo.id]: [...(prev[photo.id] ?? []), { name: '나', text: text.slice(0, 80) }] }))
    setDraft('')
  }

  return (
    <div className="space-y-3 text-xs text-[#333]">
      <div className="flex flex-wrap gap-x-3 gap-y-1" role="group" aria-label="사진첩 폴더">
        {folders.map((name) => {
          const count = name === '전체' ? page.photos.length : page.photos.filter((item) => item.folder === name).length
          return (
            <button
              key={name}
              type="button"
              onClick={() => setFolder(name)}
              aria-pressed={folder === name}
              className={cn('min-h-7', folder === name ? 'font-bold text-[#ff8a00]' : 'text-[#555] hover:underline')}
            >
              📁 {name}({count})
            </button>
          )
        })}
      </div>

      <figure className="border border-[#d5dde4] bg-white">
        <div className="flex items-center justify-between gap-2 border-b border-[#e3e8ec] bg-[#f6f8fa] px-2 py-1">
          <span className="truncate font-bold text-[#333]">{photo.title}</span>
          <span className="shrink-0 text-[#999]">{photo.date}</span>
        </div>
        <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden bg-[#eee]">
          <PhotoImage photo={photo} sizes="(min-width: 768px) 448px, 100vw" />
          <span className="pointer-events-none absolute bottom-1 right-2 font-pixel text-lg text-[#ff8a00] [text-shadow:1px_1px_0_#000]">
            {photo.date.replaceAll('.', ' ')}
          </span>
          {list.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => move(-1)}
                className="absolute left-1 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center bg-black/30 text-white hover:bg-black/50"
                aria-label="이전 사진"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                className="absolute right-1 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center bg-black/30 text-white hover:bg-black/50"
                aria-label="다음 사진"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
        <figcaption className="px-3 py-2 leading-relaxed">{photo.caption}</figcaption>
        <div className="border-t border-dotted border-[#cfd8e0] bg-[#fafbfc] px-3 py-2">
          <ul className="space-y-1" aria-label="댓글">
            {comments.length === 0 && <li className="text-[#aaa]">아직 댓글이 없어요</li>}
            {comments.map((comment, i) => (
              <li key={i} className="break-words">
                <span className="text-[#bbb]">└ </span>
                <span className="font-bold text-[var(--hp-accent)]">
                  <PersonLink name={comment.name} onVisit={onVisit}>
                    {comment.name}
                  </PersonLink>
                </span>{' '}
                : {comment.text}
              </li>
            ))}
          </ul>
          <form onSubmit={addComment} className="mt-2 flex gap-1">
            <label htmlFor="photo-comment" className="sr-only">
              댓글 쓰기
            </label>
            <input
              id="photo-comment"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={80}
              placeholder="댓글 남기기"
              className="min-h-8 min-w-0 flex-1 border border-[#c9d3dc] bg-white px-2 text-xs text-black outline-none focus:border-[var(--hp-accent)]"
            />
            <button type="submit" className="min-h-8 shrink-0 border border-[#c9d3dc] bg-[#f4f6f8] px-3 text-xs text-[#555] hover:bg-[#e6edf3]">
              확인
            </button>
          </form>
        </div>
      </figure>

      <ul className="grid grid-cols-4 gap-1.5 sm:grid-cols-6" aria-label="사진 목록">
        {list.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onSelect(item.id)}
              aria-pressed={photo.id === item.id}
              aria-label={`${item.title} 보기`}
              className={cn('relative block aspect-[4/3] w-full overflow-hidden border-2 bg-[#eee]', photo.id === item.id ? 'border-[#ff8a00]' : 'border-[#e3e8ec]')}
            >
              <PhotoImage photo={item} sizes="100px" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

const LOCKED_MESSAGE = '님의 미니홈피는 일촌에게만 공개됩니다.'
const MISSING_MESSAGES = ['님은 탈퇴한 회원입니다.', '님의 미니홈피는 공사 중입니다.']

type Stats = ReturnType<typeof useVisitorCounter>

function HomepageView({
  page,
  counter: [stats, setStats],
  onVisit,
  onSurf,
}: {
  page: Homepage
  counter: Stats
  onVisit: VisitByName
  onSurf: (friend: Friend) => string
}) {
  const isMain = page.id === 'haneul'
  const [tab, setTab] = useState<Tab>('home')
  const [photoId, setPhotoId] = useState(page.photos[0]?.id ?? '')
  const [surfMessage, setSurfMessage] = useState('')
  const moodId = isMain ? stats.mood : page.mood
  const mood = MOODS.find((item) => item.id === moodId) ?? MOODS[0]
  const today = isMain ? stats.today : page.today + 1
  const total = isMain ? stats.total : page.total + 1

  const selectTab = (next: Tab) => {
    setTab(next)
    if (next === 'photo') discover('photo-album')
    if (next === 'guestbook') discover('guestbook')
  }
  const openPhoto = (id: string) => {
    setPhotoId(id)
    selectTab('photo')
  }

  return (
    <div className="rounded-2xl border border-[var(--hp-border)] bg-[var(--hp-frame)] p-2 shadow-sm sm:p-3">
      {/* 상단: 방문자 수 + 홈피 제목 */}
      <div className="mb-2 flex flex-wrap items-center gap-x-4 gap-y-1 px-1 text-[11px] text-[#555]" aria-live="polite">
        <p>
          TODAY <span className="font-bold text-[#ff6a00]">{today}</span>
          <span className="mx-1.5 text-[#aaa]">|</span>
          TOTAL <span className="font-bold">{total.toLocaleString()}</span>
        </p>
        <h1 className="text-sm font-bold text-[var(--hp-accent)]">{page.title}</h1>
      </div>

      <div className="grid gap-2 md:grid-cols-[200px_1fr_auto]">
        {/* 왼쪽 프로필 */}
        <aside className="space-y-2 rounded-lg border border-[#c4ced7] bg-white p-3" aria-label="미니홈피 주인 정보">
          {isMain ? (
            <label className="flex items-center gap-1 text-[11px] text-[#777]">
              <span className="shrink-0">TODAY IS..</span>
              <select
                value={stats.mood}
                onChange={(event) => setStats((prev) => ({ ...prev, mood: event.target.value }))}
                className="min-h-7 min-w-0 flex-1 border border-[#d5dde4] bg-white px-1 text-[11px] text-[#333]"
              >
                {MOODS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.face} {item.label}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <p className="text-[11px] text-[#777]">
              TODAY IS.. <span className="text-[#333]">{mood.face} {mood.label}</span>
            </p>
          )}

          <div className="flex gap-3 md:flex-col">
            <div className="relative aspect-square w-28 shrink-0 overflow-hidden border border-[#d5dde4] md:w-full">
              <Avatar page={page} />
            </div>
            <p className="min-w-0 whitespace-pre-line text-xs leading-relaxed text-[#555]">{page.intro}</p>
          </div>

          <div className="space-y-1 border-t border-dashed border-[#d5dde4] pt-2 text-xs">
            <p className="text-[#333]">
              <span className="font-bold text-[var(--hp-accent)]">{page.name}</span>{' '}
              <span className={page.gender === '♀' ? 'text-[#e5739a]' : 'text-[#3d7cb0]'}>{page.gender}</span>{' '}
              <span className="text-[#999]">({page.birthday})</span>
            </p>
            <p className="text-[11px] text-[#aaa]">since {page.since}</p>
            <label className="block">
              <span className="sr-only">일촌 파도타기</span>
              <select
                value=""
                onChange={(event) => {
                  const friend = page.friends.find(([, name]) => name === event.target.value)
                  if (friend) setSurfMessage(onSurf(friend))
                }}
                className="mt-1 block min-h-7 w-full border border-[#d5dde4] bg-white px-1 text-[11px] text-[#333]"
              >
                <option value="">일촌 파도타기 ▼</option>
                {page.friends.map(([relation, name]) => (
                  <option key={name} value={name}>
                    {name} ({relation})
                  </option>
                ))}
              </select>
            </label>
            {surfMessage && <p className="text-[11px] text-[#c0392b]">{surfMessage}</p>}
          </div>

          <MiniBgm />
        </aside>

        {/* 본문 */}
        <section className="order-last min-w-0 rounded-lg border border-[#c4ced7] bg-white p-3 md:order-none" aria-label="미니홈피 본문">
          <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
            {tab === 'home' && <HomeTab page={page} onOpenPhoto={openPhoto} onVisit={onVisit} />}
            {tab === 'profile' && <ProfileTab page={page} />}
            {tab === 'photo' && <PhotoTab page={page} selectedId={photoId} onSelect={setPhotoId} onVisit={onVisit} />}
            {tab === 'guestbook' && <Guestbook owner={page.id} seeds={page.guestbook} onVisit={onVisit} />}
          </div>
        </section>

        {/* 오른쪽 메뉴 탭 */}
        <div role="tablist" aria-label="미니홈피 메뉴" aria-orientation="vertical" className="flex gap-1 md:flex-col md:pt-3">
          {TABS.map((item) => (
            <button
              key={item.id}
              id={`tab-${item.id}`}
              role="tab"
              type="button"
              aria-selected={tab === item.id}
              aria-controls={`panel-${item.id}`}
              onClick={() => selectTab(item.id)}
              className={cn(
                'min-h-9 flex-1 rounded-t-md border px-3 text-xs md:flex-none md:rounded-l-none md:rounded-r-md md:px-2.5 md:py-2',
                tab === item.id
                  ? 'border-[#c4ced7] bg-white font-bold text-[var(--hp-accent)]'
                  : 'border-[var(--hp-tab-hover)] bg-[var(--hp-tab)] text-white hover:bg-[var(--hp-tab-hover)]',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function HomepageSimulation() {
  useDiscoverOnMount('personal-homepage', 'visitor-counter')
  const counter = useVisitorCounter()
  const [trail, setTrail] = useState<OwnerId[]>(['haneul'])
  const owner = trail[trail.length - 1]
  const page = HOMEPAGES[owner]
  const topRef = useRef<HTMLDivElement>(null)
  const shownOwner = useRef<OwnerId>(owner)

  // 홈피를 옮기면 그 사람 BGM으로 바꾸고 화면 맨 위로
  useEffect(() => {
    if (shownOwner.current === owner) return
    shownOwner.current = owner
    chiptune.select(page.bgm)
    topRef.current?.scrollIntoView({ block: 'start' })
  }, [page.bgm, owner])

  const visit = (target: OwnerId) => {
    if (target === owner) return
    setTrail((prev) => [...prev, target].slice(-12))
    if (target !== 'haneul') discover('wave-surfing')
  }
  const visitByName: VisitByName = (name) => {
    const target = OWNER_BY_NAME[name]
    if (!target || target === owner) return false
    visit(target)
    return true
  }
  const surf = ([, name, target]: Friend) => {
    if (target === 'locked') return `${name}${LOCKED_MESSAGE}`
    if (target === null) return `${name}${MISSING_MESSAGES[name.length % MISSING_MESSAGES.length]}`
    if (target === owner) return ''
    visit(target)
    return ''
  }

  const theme = page.theme
  const style = {
    backgroundColor: theme.bg,
    backgroundImage: `radial-gradient(${theme.dot} 1px, transparent 1px)`,
    backgroundSize: '8px 8px',
    '--hp-accent': theme.accent,
    '--hp-frame': theme.frame,
    '--hp-border': theme.border,
    '--hp-tab': theme.tab,
    '--hp-tab-hover': theme.tabHover,
  } as CSSProperties

  return (
    <div ref={topRef} className="min-h-full p-2 font-sans sm:p-6" style={style}>
      <div className="mx-auto max-w-4xl">
        {trail.length > 1 && (
          <nav aria-label="파도타기 경로" className="mb-2 flex flex-wrap items-center gap-2 text-[11px] text-[#555]">
            <button
              type="button"
              onClick={() => setTrail((prev) => prev.slice(0, -1))}
              className="flex min-h-7 items-center gap-1 rounded border border-[#b5c0ca] bg-white px-2 hover:bg-[#f4f6f8]"
            >
              <Undo2 className="h-3 w-3" aria-hidden="true" /> 뒤로
            </button>
            {owner !== 'haneul' && (
              <button
                type="button"
                onClick={() => setTrail((prev) => [...prev, 'haneul'])}
                className="flex min-h-7 items-center gap-1 rounded border border-[#b5c0ca] bg-white px-2 hover:bg-[#f4f6f8]"
              >
                <Home className="h-3 w-3" aria-hidden="true" /> 하늘이 홈피로
              </button>
            )}
            <span className="min-w-0 truncate">
              🌊 {trail.map((id) => HOMEPAGES[id].name).join(' › ')}
            </span>
          </nav>
        )}
        <HomepageView key={`${owner}-${trail.length}`} page={page} counter={counter} onVisit={visitByName} onSurf={surf} />
      </div>
    </div>
  )
}
