'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Pause, Play, SkipForward } from 'lucide-react'
import { discover, useDiscoverOnMount } from '@/lib/archive-store'
import { chiptune, useChiptune } from '@/lib/audio/chiptune-player'
import { MOODS, PHOTOS, PROFILE } from '@/lib/data/homepage'
import { TRACKS } from '@/lib/data/tracks'
import { usePersistentStore } from '@/lib/persistent-store'
import { homepageStore } from '@/lib/stores'
import { cn } from '@/lib/utils'
import { Guestbook } from './guestbook'

type Tab = 'profile' | 'photo' | 'guestbook'
const TABS: { id: Tab; label: string }[] = [
  { id: 'profile', label: 'PROFILE' },
  { id: 'photo', label: 'PHOTO' },
  { id: 'guestbook', label: 'GUESTBOOK' },
]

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

function MiniBgm() {
  const player = useChiptune()
  const track = TRACKS[player.trackIndex]
  const toggle = () => {
    chiptune.toggle()
    discover('homepage-bgm')
  }
  return (
    <div className="border border-[#7aa5d6] bg-[#0a246a] p-2 text-white">
      <p className="text-[10px] tracking-widest text-win-light">♬ BGM</p>
      <div className="overflow-hidden whitespace-nowrap text-xs">
        <p className={cn('inline-block', player.playing && 'marquee')}>
          {track.title} - {track.artist}
        </p>
      </div>
      <div className="mt-1 flex items-center gap-1">
        <button
          type="button"
          onClick={toggle}
          className="win-bevel grid h-8 w-8 place-items-center bg-win text-black active:win-inset"
          aria-label={player.playing ? 'BGM 일시정지' : 'BGM 재생'}
        >
          {player.playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
        </button>
        <button
          type="button"
          onClick={() => {
            chiptune.next()
            discover('homepage-bgm')
          }}
          className="win-bevel grid h-8 w-8 place-items-center bg-win text-black active:win-inset"
          aria-label="다음 BGM"
        >
          <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <div className="ml-1 h-2 flex-1 bg-black/40" aria-hidden="true">
          <div className="h-full bg-warn" style={{ width: `${(player.position / player.duration) * 100}%` }} />
        </div>
      </div>
      {!player.supported && <p className="mt-1 text-[10px] text-warn">이 브라우저는 소리를 지원하지 않아요</p>}
    </div>
  )
}

function ProfileTab({ mood }: { mood: string }) {
  const current = MOODS.find((item) => item.id === mood) ?? MOODS[0]
  return (
    <div className="space-y-4 text-sm text-black">
      <div className="border-2 border-dashed border-[#f4a6c0] bg-[#fff5f9] p-3">
        <p className="font-bold text-[#c2185b]">♡ 자기소개 ♡</p>
        <p className="mt-1 leading-relaxed">{PROFILE.intro}</p>
      </div>
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">프로필 정보</caption>
        <tbody>
          {[
            ['이름', PROFILE.name],
            ['생일', PROFILE.birthday],
            ['혈액형', PROFILE.blood],
            ['학교', PROFILE.school],
            ['좋아하는 것', PROFILE.likes.join(', ')],
            ['오늘의 기분', `${current.face} ${current.label}`],
          ].map(([key, value]) => (
            <tr key={key} className="border-b border-dotted border-[#7aa5d6]">
              <th scope="row" className="w-28 bg-[#e8f0fa] px-2 py-1.5 font-normal text-[#0a246a]">
                ▶ {key}
              </th>
              <td className="px-2 py-1.5">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <p className="font-bold text-[#0a246a]">★ 나의 일촌 ★</p>
        <ul className="mt-1 flex flex-wrap gap-2">
          {PROFILE.friends.map((friend) => (
            <li key={friend} className="border border-[#7aa5d6] bg-white px-2 py-0.5 text-xs">
              {friend}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function PhotoTab() {
  const [selected, setSelected] = useState(0)
  const photo = PHOTOS[selected]
  return (
    <div className="space-y-3">
      <figure className="border border-[#7aa5d6] bg-white p-2">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e8f0fa]">
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" style={{ imageRendering: 'pixelated' }} />
          <span className="absolute bottom-1 right-2 font-pixel text-lg text-[#ff8a00] [text-shadow:1px_1px_0_#000]">
            {photo.date.replaceAll('.', ' ')}
          </span>
        </div>
        <figcaption className="mt-2 flex justify-between text-sm text-black">
          <span className="font-bold">{photo.title}</span>
          <span className="text-[#555]">{photo.date}</span>
        </figcaption>
      </figure>
      <ul className="grid grid-cols-4 gap-2" aria-label="사진 목록">
        {PHOTOS.map((item, index) => (
          <li key={item.src}>
            <button
              type="button"
              onClick={() => setSelected(index)}
              aria-pressed={selected === index}
              aria-label={`${item.title} 보기`}
              className={cn('relative block aspect-square w-full border-2 bg-white', selected === index ? 'border-[#ff8a00]' : 'border-[#7aa5d6]')}
            >
              <Image src={item.src} alt="" fill sizes="120px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function HomepageSimulation() {
  useDiscoverOnMount('personal-homepage', 'visitor-counter')
  const [stats, setStats] = useVisitorCounter()
  const [tab, setTab] = useState<Tab>('profile')

  const selectTab = (next: Tab) => {
    setTab(next)
    if (next === 'photo') discover('photo-album')
    if (next === 'guestbook') discover('guestbook')
  }

  return (
    <div
      className="min-h-full p-2 font-mono sm:p-6"
      style={{
        backgroundColor: '#dfe9f5',
        backgroundImage:
          'radial-gradient(#b9cfe8 1.5px, transparent 1.5px), radial-gradient(#f4c6d6 1.5px, transparent 1.5px)',
        backgroundSize: '22px 22px',
        backgroundPosition: '0 0, 11px 11px',
      }}
    >
      <div className="mx-auto max-w-4xl border-4 border-double border-[#7aa5d6] bg-[#f7fbff]">
        <div className="overflow-hidden border-b-2 border-[#7aa5d6] bg-[#0a246a] py-1.5 text-white">
          <h1 className="marquee text-base font-bold tracking-widest">
            ★★ WELCOME TO MY HOMEPAGE ★★ {PROFILE.nickname}의 홈페이지에 오신 걸 환영해요~ ★★
          </h1>
        </div>

        <div className="grid gap-0 md:grid-cols-[220px_1fr]">
          <aside className="space-y-3 border-b-2 border-[#7aa5d6] p-3 md:border-b-0 md:border-r-2" aria-label="홈페이지 정보">
            <div className="grid grid-cols-2 gap-1 text-center text-xs text-[#0a246a]" aria-live="polite">
              <div className="border border-[#7aa5d6] bg-white p-1">
                <p>TODAY</p>
                <p className="font-pixel text-2xl leading-none text-[#c0392b]">{String(stats.today).padStart(3, '0')}</p>
              </div>
              <div className="border border-[#7aa5d6] bg-white p-1">
                <p>TOTAL</p>
                <p className="font-pixel text-2xl leading-none text-black">{String(stats.total).padStart(6, '0')}</p>
              </div>
            </div>

            <div className="flex gap-3 md:flex-col">
              <div className="relative aspect-square w-28 shrink-0 border-2 border-[#7aa5d6] bg-white p-1 md:w-full">
                <div className="relative h-full w-full">
                  <Image src="/images/profile.png" alt={`${PROFILE.nickname}의 프로필 사진`} fill sizes="200px" className="object-cover" priority />
                </div>
              </div>
              <div className="min-w-0 text-xs text-black">
                <p className="text-sm font-bold text-[#c2185b]">{PROFILE.nickname}</p>
                <p className="text-[#555]">since {PROFILE.since}</p>
                <label className="mt-2 block text-[#0a246a]">
                  오늘의 기분
                  <select
                    value={stats.mood}
                    onChange={(event) => setStats((prev) => ({ ...prev, mood: event.target.value }))}
                    className="win-inset mt-1 block min-h-9 w-full bg-white px-1 text-xs text-black"
                  >
                    {MOODS.map((mood) => (
                      <option key={mood.id} value={mood.id}>
                        {mood.face} {mood.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <MiniBgm />
          </aside>

          <section className="p-3" aria-label="홈페이지 본문">
            <div role="tablist" aria-label="홈페이지 메뉴" className="mb-3 flex flex-wrap gap-1">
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
                    'min-h-10 border-2 px-3 text-sm font-bold',
                    tab === item.id ? 'border-[#0a246a] bg-[#0a246a] text-white' : 'border-[#7aa5d6] bg-white text-[#0a246a] hover:bg-[#e8f0fa]',
                  )}
                >
                  [{item.label}]
                </button>
              ))}
            </div>
            <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
              {tab === 'profile' && <ProfileTab mood={stats.mood} />}
              {tab === 'photo' && <PhotoTab />}
              {tab === 'guestbook' && <Guestbook />}
            </div>
          </section>
        </div>

        <p className="border-t-2 border-[#7aa5d6] bg-[#e8f0fa] px-3 py-1.5 text-center text-[11px] text-[#555]">
          Copyright ⓒ 2002 하늘빛소녀 All rights reserved. | 이 홈페이지는 1024x768 해상도에 최적화되어 있습니다.
        </p>
      </div>
    </div>
  )
}
