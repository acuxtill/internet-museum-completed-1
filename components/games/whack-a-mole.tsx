'use client'

import { useEffect, useRef, useState } from 'react'
import { Hammer, RotateCcw } from 'lucide-react'
import { PixelButton } from '@/components/pixel-button'
import { discover } from '@/lib/archive-store'
import { usePersistentStore } from '@/lib/persistent-store'
import { gameStore } from '@/lib/stores'
import { cn } from '@/lib/utils'

type Kind = 'mole' | 'gold' | 'bomb'
type Mole = { id: number; kind: Kind; until: number }
type Phase = 'ready' | 'playing' | 'done'

const GAME_MS = 30_000
const HOLES = 9
const LOOK: Record<Kind, { face: string; label: string; points: number }> = {
  mole: { face: '🐹', label: '두더지', points: 1 },
  gold: { face: '⭐', label: '황금 두더지', points: 3 },
  bomb: { face: '💣', label: '폭탄', points: -3 },
}

function rollKind(): Kind {
  const roll = Math.random()
  if (roll < 0.1) return 'gold'
  if (roll < 0.28) return 'bomb'
  return 'mole'
}

export function WhackAMole() {
  const [phase, setPhase] = useState<Phase>('ready')
  const [holes, setHoles] = useState<(Mole | null)[]>(() => Array(HOLES).fill(null))
  const [score, setScore] = useState(0)
  const [left, setLeft] = useState(GAME_MS)
  const [hits, setHits] = useState<Record<number, Kind>>({})
  const [games, setGames] = usePersistentStore(gameStore)
  const scoreRef = useRef(0)
  const nextId = useRef(0)

  useEffect(() => {
    if (phase !== 'playing') return
    const startedAt = Date.now()
    let nextSpawn = startedAt + 400

    const timer = window.setInterval(() => {
      const now = Date.now()
      const elapsed = now - startedAt
      if (elapsed >= GAME_MS) {
        window.clearInterval(timer)
        setLeft(0)
        setHoles(Array(HOLES).fill(null))
        setPhase('done')
        const final = scoreRef.current
        setGames((prev) => ({ ...prev, moleBest: Math.max(prev.moleBest ?? 0, final) }))
        discover('whack-a-mole')
        return
      }
      setLeft(GAME_MS - elapsed)
      // 시간이 갈수록 더 자주, 더 짧게 나온다
      const progress = elapsed / GAME_MS
      setHoles((prev) => {
        const next = prev.map((mole) => (mole && mole.until > now ? mole : null))
        if (now >= nextSpawn) {
          const empty = next.flatMap((mole, i) => (mole ? [] : [i]))
          const count = progress > 0.5 && Math.random() < 0.35 ? 2 : 1
          for (let n = 0; n < count && empty.length; n++) {
            const pick = empty.splice(Math.floor(Math.random() * empty.length), 1)[0]
            next[pick] = { id: nextId.current++, kind: rollKind(), until: now + 1100 - 500 * progress }
          }
          nextSpawn = now + 750 - 380 * progress
        }
        return next
      })
    }, 80)
    return () => window.clearInterval(timer)
  }, [phase, setGames])

  const start = () => {
    scoreRef.current = 0
    setScore(0)
    setLeft(GAME_MS)
    setHits({})
    setHoles(Array(HOLES).fill(null))
    setPhase('playing')
  }

  const whack = (index: number) => {
    const mole = holes[index]
    if (phase !== 'playing' || !mole) return
    scoreRef.current = Math.max(0, scoreRef.current + LOOK[mole.kind].points)
    setScore(scoreRef.current)
    setHoles((prev) => prev.map((m, i) => (i === index ? null : m)))
    setHits((prev) => ({ ...prev, [index]: mole.kind }))
    window.setTimeout(() => setHits((prev) => {
      const next = { ...prev }
      delete next[index]
      return next
    }), 300)
  }

  return (
    <div className="border-2 border-warn/60 bg-black p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 font-pixel text-lg">
        <h2 className="flex items-center gap-2 text-2xl text-warn">
          <Hammer className="h-5 w-5" aria-hidden="true" />
          두더지 잡기
        </h2>
        <p className="text-foreground/60">
          BEST <span className="text-warn">{games.moleBest ?? '-'}</span>점
        </p>
      </div>

      {phase === 'ready' && (
        <div className="py-10 text-center">
          <p className="font-pixel text-2xl text-foreground">30초 동안 튀어나오는 두더지를 클릭!</p>
          <p className="mt-2 text-sm text-foreground/70">
            🐹 +1점 · ⭐ +3점 · 💣 -3점 (폭탄은 누르지 마세요). 매 판 나오는 위치와 순서가 달라요.
          </p>
          <PixelButton size="lg" variant="warn" className="mt-6" onClick={start}>
            START
          </PixelButton>
        </div>
      )}

      {phase !== 'ready' && (
        <div className="pt-4">
          <div className="flex justify-between font-pixel text-xl">
            <span className="text-foreground/70">
              SCORE <span className="text-phosphor">{score}</span>
            </span>
            <span className={cn(left < 5000 ? 'text-error' : 'text-foreground/70')}>{(left / 1000).toFixed(1)}s</span>
          </div>
          <div className="mx-auto mt-3 h-2 max-w-md bg-[#1a1f1b]" aria-hidden="true">
            <div className="h-full bg-warn transition-[width] duration-100" style={{ width: `${(left / GAME_MS) * 100}%` }} />
          </div>

          {phase === 'playing' ? (
            <div className="mx-auto mt-5 grid max-w-md grid-cols-3 gap-3">
              {holes.map((mole, i) => (
                <button
                  key={i}
                  type="button"
                  onPointerDown={() => whack(i)}
                  aria-label={mole ? `${i + 1}번 구멍: ${LOOK[mole.kind].label}` : `${i + 1}번 구멍: 비어 있음`}
                  className={cn(
                    'relative grid aspect-square select-none place-items-center overflow-hidden rounded-full border-4 border-[#3b2a18] bg-[radial-gradient(circle_at_50%_70%,#1a0f06_45%,#4a3320_46%)] text-5xl touch-manipulation sm:text-6xl',
                    hits[i] === 'bomb' && 'bg-error/40',
                    hits[i] && hits[i] !== 'bomb' && 'bg-phosphor/30',
                  )}
                >
                  {mole && (
                    <span key={mole.id} className="animate-[mole-pop_120ms_ease-out]" aria-hidden="true">
                      {LOOK[mole.kind].face}
                    </span>
                  )}
                  {hits[i] && (
                    <span className={cn('absolute top-1 font-pixel text-xl', hits[i] === 'bomb' ? 'text-error' : 'text-phosphor')} aria-hidden="true">
                      {LOOK[hits[i]].points > 0 ? `+${LOOK[hits[i]].points}` : LOOK[hits[i]].points}
                    </span>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center font-pixel" role="status">
              <p className="text-lg text-foreground/60">TIME UP!</p>
              <p className="glow text-6xl text-warn">{score}점</p>
              <p className="mt-3 text-2xl text-foreground">
                {score >= 30 ? '전설의 두더지 사냥꾼!' : score >= 15 ? '손이 꽤 빠르시네요 ^^' : '두더지들이 비웃고 있어요...'}
              </p>
              <PixelButton variant="warn" className="mt-6" onClick={start}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                다시 하기
              </PixelButton>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
