'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useArchive } from '@/lib/archive-store'
import { usePersistentStore } from '@/lib/persistent-store'
import { endingStore } from '@/lib/stores'
import { ResetRecords } from '@/components/reset-records'

export function EndingPage() {
  const { count, endingUnlocked } = useArchive()
  const [store, setStore] = usePersistentStore(endingStore)
  const [n, setN] = useState(10)
  const [off, setOff] = useState(false)
  useEffect(() => { if (!endingUnlocked) return; const id = window.setInterval(() => setN((x) => { if (x <= 1) { window.clearInterval(id); setTimeout(() => setOff(true), 900); return 0 } return x - 1 }), 1000); return () => window.clearInterval(id) }, [endingUnlocked])
  useEffect(() => { if (off) setStore({ seen: true }) }, [off, setStore])
  if (!endingUnlocked) return <div className="grid min-h-[calc(100dvh-8rem)] place-items-center p-6"><div className="max-w-xl border-2 border-warn bg-black p-6 text-center"><p className="font-pixel text-2xl text-warn">ACCESS DENIED</p><p className="mt-3 text-foreground/70">기록을 15개 이상 발견하면 마지막 신호를 확인할 수 있습니다.</p><p className="mt-2 font-pixel text-xl text-phosphor">CURRENT RECORDS: {count}</p><Link href="/village" className="mt-5 inline-block border border-phosphor px-4 py-2 font-pixel text-xl text-phosphor">마을로 돌아가기</Link></div></div>
  if (off) return <div className="grid min-h-dvh place-items-center bg-[#f1f0e8] p-6 text-[#151515]"><div className="max-w-2xl text-center"><p className="font-mono text-xs tracking-[0.4em]">CONNECTION TERMINATED</p><h1 className="mt-5 font-serif text-4xl sm:text-6xl">인터넷은 사라지지 않았습니다.</h1><p className="mt-5 text-lg leading-8 text-black/70">우리가 사용하던 인터넷의 모습이 사라졌을 뿐입니다.<br />당신이 발견한 {count}개의 기록은 이곳에 남아 있습니다.</p><Link href="/2026" className="mt-8 inline-block border border-black px-5 py-3 font-mono hover:bg-black hover:text-white">RETURN TO 2026 →</Link><ResetRecords tone="paper" className="mt-6 block mx-auto" /></div></div>
  return <div className="grid min-h-dvh place-items-center bg-black p-6 font-pixel text-phosphor"><div className="text-center"><p className="text-xl tracking-[0.3em] text-warn">SYSTEM WARNING</p><h1 className="mt-4 text-4xl sm:text-6xl">THIS VERSION OF INTERNET<br />WILL BE DISCONTINUED.</h1><p className="mt-8 text-7xl text-error">{n}</p><p className="mt-4 text-xl">ARCHIVE SIGNAL UNSTABLE...</p></div></div>
}
