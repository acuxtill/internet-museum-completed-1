'use client'

import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import { discover } from '@/lib/archive-store'
import { PERIODS, routeFor } from '@/lib/data/routes'
import { usePersistentStore } from '@/lib/persistent-store'
import { memoryStore, type MemoryPeriod } from '@/lib/stores'
import { cn } from '@/lib/utils'

export function MemoryPage() {
  const [saved, setSaved] = usePersistentStore(memoryStore)
  const [selected, setSelected] = useState<MemoryPeriod | null>(saved)
  const item = PERIODS.find((p) => p.id === selected)
  const route = item ? routeFor(item.id) : []
  const choose = (id: MemoryPeriod) => { setSelected(id); setSaved(id); discover('memory-profile') }
  return (
    <div className="mx-auto max-w-4xl p-4 sm:p-8">
      <div className="border-2 border-warn/60 bg-black p-5">
        <div className="flex items-center gap-3"><Sparkles className="h-6 w-6 text-warn" /><p className="font-pixel text-lg text-warn">MEMORY PROFILE</p></div>
        <h1 className="mt-1 font-pixel text-4xl leading-tight text-phosphor sm:text-5xl">언제 인터넷을 시작했나요?</h1>
        <p className="mt-3 text-sm text-foreground/70">처음 인터넷을 사용했던 시기를 고르면 마을의 7개 장소를 도는 추천 동선을 만들어드립니다.</p>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {PERIODS.map((period) => <button key={period.id} type="button" onClick={() => choose(period.id)} aria-pressed={selected === period.id} className={cn('min-h-32 border-2 bg-crt p-4 text-left', selected === period.id ? 'border-phosphor bg-phosphor/10' : 'border-foreground/20 hover:border-phosphor/60')}><span className={cn('font-pixel text-aqua', /[가-힣]/.test(period.label) ? 'text-xl' : 'text-2xl')}>{period.label}</span><span className="mt-2 block text-sm leading-6 text-foreground/70">{period.text}</span></button>)}
      </div>
      {item && (
        <div className="mt-5 border-2 border-phosphor/50 bg-black p-5">
          <p className="font-pixel text-xl text-phosphor">YOUR ROUTE READY</p>
          <p className="mt-2 text-foreground/70">{item.text}</p>
          <p className="mt-2 font-pixel text-lg text-aqua">{route.map((place) => place.label).join(' → ')}</p>
          <a href="/village" className="mt-4 inline-block border border-phosphor px-4 py-2 font-pixel text-xl text-phosphor hover:bg-phosphor hover:text-black">마을에서 탐험 시작 →</a>
        </div>
      )}
    </div>
  )
}
