'use client'

import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import { discover } from '@/lib/archive-store'
import { usePersistentStore } from '@/lib/persistent-store'
import { memoryStore, type MemoryPeriod } from '@/lib/stores'
import { cn } from '@/lib/utils'

const PERIODS: { id: MemoryPeriod; label: string; text: string; route: string }[] = [
  { id: '2000-2005', label: '2000 — 2005', text: '전화선, 개인 홈페이지, PC방, 채팅방의 기억으로 안내합니다.', route: '/pc-communication' },
  { id: '2006-2010', label: '2006 — 2010', text: '미니홈피, UCC, 플래시 게임과 블로그를 중심으로 안내합니다.', route: '/homepage' },
  { id: '2011-2015', label: '2011 — 2015', text: '스마트폰과 SNS가 웹의 중심으로 이동하던 시기를 살펴봅니다.', route: '/timeline' },
  { id: 'unknown', label: '기억나지 않는다', text: '가장 오래된 기록부터 랜덤하게 탐험합니다.', route: '/village' },
]

export function MemoryPage() {
  const [saved, setSaved] = usePersistentStore(memoryStore)
  const [selected, setSelected] = useState<MemoryPeriod | null>(saved)
  const item = PERIODS.find((p) => p.id === selected)
  const choose = (id: MemoryPeriod) => { setSelected(id); setSaved(id); discover('memory-profile') }
  return (
    <div className="mx-auto max-w-4xl p-4 sm:p-8">
      <div className="border-2 border-warn/60 bg-black p-5">
        <div className="flex items-center gap-3"><Sparkles className="h-6 w-6 text-warn" /><p className="font-pixel text-lg text-warn">MEMORY PROFILE</p></div>
        <h1 className="mt-1 font-pixel text-5xl text-phosphor">당신의 인터넷 기억</h1>
        <p className="mt-3 text-sm text-foreground/70">처음 인터넷을 사용했던 시기를 고르면 박물관의 추천 동선을 만들어드립니다.</p>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {PERIODS.map((period) => <button key={period.id} type="button" onClick={() => choose(period.id)} aria-pressed={selected === period.id} className={cn('min-h-32 border-2 bg-crt p-4 text-left', selected === period.id ? 'border-phosphor bg-phosphor/10' : 'border-foreground/20 hover:border-phosphor/60')}><span className="font-pixel text-2xl text-aqua">{period.label}</span><span className="mt-2 block text-sm leading-6 text-foreground/70">{period.text}</span></button>)}
      </div>
      {item && <div className="mt-5 border-2 border-phosphor/50 bg-black p-5"><p className="font-pixel text-xl text-phosphor">YOUR ROUTE READY</p><p className="mt-2 text-foreground/70">{item.text}</p><a href={item.route} className="mt-4 inline-block border border-phosphor px-4 py-2 font-pixel text-xl text-phosphor hover:bg-phosphor hover:text-black">추천 탐험 시작 →</a></div>}
    </div>
  )
}
