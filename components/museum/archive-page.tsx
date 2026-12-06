'use client'

import Link from 'next/link'
import { Archive, ArrowUpRight, Check, LockKeyhole } from 'lucide-react'
import { useArchive } from '@/lib/archive-store'
import { CATEGORY_LABELS } from '@/lib/data/archive'
import { RANKS, nextRank, rankFor } from '@/lib/data/ranks'
import { usePersistentStore } from '@/lib/persistent-store'
import { memoryStore } from '@/lib/stores'
import { cn } from '@/lib/utils'
import { ShareCard } from './share-card'

export function ArchivePage() {
  const { records, count, total, percent, endingUnlocked } = useArchive()
  const [period] = usePersistentStore(memoryStore)
  const rank = rankFor(count)
  const next = nextRank(count)
  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-7">
      <header className="border-2 border-phosphor/60 bg-black p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-pixel text-lg text-aqua">INTERNET MUSEUM / RECORDS</p>
            <h1 className="glow font-pixel text-5xl leading-none text-phosphor">YOUR ARCHIVE</h1>
            <p className="mt-2 max-w-2xl text-sm text-foreground/70">마을에서 발견한 기록은 이곳에 보관됩니다. 기록을 15개 모으면 마지막 신호가 열립니다.</p>
          </div>
          <Archive className="h-10 w-10 shrink-0 text-phosphor/70" aria-hidden="true" />
        </div>
        <div className="mt-5 border border-phosphor/40 bg-crt p-3">
          <div className="flex justify-between font-pixel text-xl"><span>{count} / {total} RECORDS</span><span>{percent}%</span></div>
          <div className="mt-2 h-5 border border-phosphor/40 bg-black p-0.5"><div className="h-full bg-phosphor transition-all" style={{ width: `${percent}%` }} /></div>
        </div>
        <section aria-labelledby="rank-title" className="mt-3 border border-warn/40 bg-crt p-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="rank-title" className="font-pixel text-xl text-warn">
              MY RANK{' '}
              <span className="glow text-2xl">{rank ? `${rank.level} ${rank.name}` : 'Lv.0 접속 대기'}</span>
            </h2>
            <p className="font-pixel text-lg text-foreground/60">
              {next ? `다음 등급 ${next.level} ${next.name}까지 기록 ${next.min - count}개` : '최고 등급 달성!'}
            </p>
          </div>
          <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {RANKS.map((r) => {
              const got = count >= r.min
              return (
                <li
                  key={r.level}
                  title={got ? r.desc : `기록 ${r.min}개를 모으면 받을 수 있어요`}
                  className={cn(
                    'border-2 px-2 py-1.5 text-center font-pixel leading-tight',
                    got ? '-rotate-2 border-black bg-warn text-black shadow-[2px_2px_0_#000]' : 'border-dashed border-foreground/20 text-foreground/35',
                  )}
                >
                  <span className="block text-base">{got ? r.level : '???'}</span>
                  <span className="block text-lg">{got ? r.name : `기록 ${r.min}`}</span>
                </li>
              )
            })}
          </ul>
          <ShareCard count={count} total={total} period={period} />
        </section>
      </header>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {records.map((item) => (
          <Link key={item.id} href={item.discovered ? item.route : '#'} aria-disabled={!item.discovered} onClick={(e) => { if (!item.discovered) e.preventDefault() }} className={cn('group border-2 bg-black p-4', item.discovered ? 'border-phosphor/50 hover:border-phosphor' : 'border-foreground/15 opacity-60')}>
            <div className="flex items-start justify-between gap-2">
              <span className="font-pixel text-sm text-aqua">{item.year} / {CATEGORY_LABELS[item.category]}</span>
              {item.discovered ? <Check className="h-5 w-5 text-phosphor" /> : <LockKeyhole className="h-5 w-5 text-foreground/40" />}
            </div>
            <h2 className="mt-2 font-pixel text-2xl leading-none text-foreground group-hover:text-phosphor">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground/65">{item.discovered ? item.description : '아직 발견하지 못한 기록입니다.'}</p>
            <p className="mt-3 font-pixel text-base text-foreground/50">{item.discovered ? 'OPEN RECORD →' : `HINT: ${item.hint}`}</p>
          </Link>
        ))}
      </div>

      {endingUnlocked && (
        <Link href="/ending" className="mt-5 flex items-center justify-between border-2 border-warn bg-warn/5 p-4 font-pixel text-xl text-warn hover:bg-warn hover:text-black">
          <span>!! SIGNAL LOST EVENT UNLOCKED !!</span><ArrowUpRight className="h-6 w-6" />
        </Link>
      )}
    </div>
  )
}
