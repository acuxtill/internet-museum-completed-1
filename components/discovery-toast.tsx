'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { onDiscover } from '@/lib/archive-store'
import { ENDING_THRESHOLD, TOTAL_RECORDS } from '@/lib/data/archive'
import { rankUpAt, type Rank } from '@/lib/data/ranks'
import { PixelBadge } from './pixel-badge'

type Toast = { id: string; title: string; count: number; ending: boolean; rank: Rank | null }

export function DiscoveryToast() {
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(() => {
    return onDiscover((item, count) => {
      const toast: Toast = { id: `${item.id}-${Date.now()}`, title: item.title, count, ending: count === ENDING_THRESHOLD, rank: rankUpAt(count) }
      setToasts((prev) => [...prev.slice(-2), toast])
      window.setTimeout(
        () => setToasts((prev) => prev.filter((entry) => entry.id !== toast.id)),
        toast.ending ? 9000 : toast.rank ? 5500 : 3800,
      )
    })
  }, [])

  return (
    <div aria-live="polite" className="pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-[95] flex w-[min(320px,calc(100vw-2rem))] flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast-in pointer-events-auto border-2 bg-black/95 p-3 font-pixel ${
            toast.ending ? 'border-warn text-warn' : 'border-phosphor text-phosphor'
          }`}
        >
          <p className="text-sm tracking-widest opacity-80">{toast.ending ? '!! SYSTEM WARNING !!' : '>> NEW RECORD FOUND'}</p>
          <p className="glow text-2xl leading-tight">{toast.title}</p>
          <p className="text-base text-foreground/80">
            ARCHIVE {String(toast.count).padStart(2, '0')} / {TOTAL_RECORDS}
          </p>
          {toast.rank && (
            <p className="mt-1 flex items-center gap-2 border-t border-dashed border-current/40 pt-1.5 text-lg text-warn">
              <PixelBadge rank={toast.rank} className="float-y h-8 w-8 shrink-0" />
              <span>
                배지 획득! <span className="glow">{toast.rank.level}</span>
              </span>
            </p>
          )}
          {toast.ending && (
            <Link href="/ending" className="mt-2 inline-block border border-warn px-2 py-1 text-lg hover:bg-warn hover:text-black">
              {'> 신호가 불안정합니다. 확인하기'}
            </Link>
          )}
        </div>
      ))}
    </div>
  )
}
