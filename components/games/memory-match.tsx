'use client'

import { useEffect, useRef, useState } from 'react'
import { Layers, RotateCcw } from 'lucide-react'
import { PixelButton } from '@/components/pixel-button'
import { discover } from '@/lib/archive-store'
import { MEMORY_ICONS, MEMORY_PAIRS, shuffle } from '@/lib/data/games'
import { usePersistentStore } from '@/lib/persistent-store'
import { gameStore } from '@/lib/stores'
import { cn } from '@/lib/utils'

type Card = { id: number; icon: string }

/** 매 판마다 그림 16종 중 8종을 골라 섞는다 */
function deal(): Card[] {
  const icons = shuffle(MEMORY_ICONS).slice(0, MEMORY_PAIRS)
  return shuffle([...icons, ...icons]).map((icon, id) => ({ id, icon }))
}

export function MemoryMatch() {
  const [cards, setCards] = useState<Card[]>([])
  const [flipped, setFlipped] = useState<number[]>([])
  const [matched, setMatched] = useState<Set<string>>(() => new Set())
  const [moves, setMoves] = useState(0)
  const [games, setGames] = usePersistentStore(gameStore)
  const busy = useRef(false)

  useEffect(() => setCards(deal()), [])

  const done = cards.length > 0 && matched.size === MEMORY_PAIRS

  const restart = () => {
    busy.current = false
    setCards(deal())
    setFlipped([])
    setMatched(new Set())
    setMoves(0)
  }

  const flip = (index: number) => {
    if (busy.current || flipped.includes(index) || matched.has(cards[index].icon)) return
    const next = [...flipped, index]
    setFlipped(next)
    if (next.length < 2) return

    const total = moves + 1
    setMoves(total)
    const [a, b] = next
    if (cards[a].icon === cards[b].icon) {
      const nextMatched = new Set(matched).add(cards[a].icon)
      setMatched(nextMatched)
      setFlipped([])
      if (nextMatched.size === MEMORY_PAIRS) {
        setGames((prev) => ({ ...prev, memoryBest: prev.memoryBest ? Math.min(prev.memoryBest, total) : total }))
        discover('memory-match')
      }
      return
    }
    busy.current = true
    window.setTimeout(() => {
      setFlipped([])
      busy.current = false
    }, 750)
  }

  return (
    <div className="border-2 border-[#ff7ad9]/60 bg-black p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 font-pixel text-lg">
        <h2 className="flex items-center gap-2 text-2xl text-[#ff7ad9]">
          <Layers className="h-5 w-5" aria-hidden="true" />
          추억의 카드 짝맞추기
        </h2>
        <p className="text-foreground/60">
          BEST <span className="text-warn">{games.memoryBest ?? '-'}</span>번
        </p>
      </div>
      <p className="mt-2 text-sm text-foreground/70">
        그 시절 물건 8쌍을 가장 적게 뒤집어서 찾아보세요. 판마다 나오는 그림과 위치가 바뀌어요.
      </p>

      <div className="mt-3 flex justify-between font-pixel text-xl text-foreground/70">
        <span>
          시도 <span className="text-aqua">{moves}</span>번
        </span>
        <span>
          찾은 짝 <span className="text-phosphor">{matched.size}</span> / {MEMORY_PAIRS}
        </span>
      </div>

      <div className="mx-auto mt-3 grid max-w-md grid-cols-4 gap-2 [perspective:600px]">
        {cards.map((card, i) => {
          const isMatched = matched.has(card.icon)
          const faceUp = isMatched || flipped.includes(i)
          return (
            <button
              key={`${card.id}-${card.icon}`}
              type="button"
              onClick={() => flip(i)}
              disabled={isMatched}
              aria-label={faceUp ? `${i + 1}번 카드: ${card.icon}` : `${i + 1}번 카드: 뒤집힌 카드`}
              className={cn(
                'grid aspect-square select-none place-items-center border-2 text-4xl transition-colors sm:text-5xl',
                faceUp ? 'border-[#ff7ad9] bg-[#1d1320]' : 'border-[#3a443d] bg-dither bg-[#101511] hover:border-[#ff7ad9]',
                isMatched && 'border-phosphor bg-phosphor/10',
              )}
            >
              {faceUp ? (
                <span key="face" className="animate-[card-flip_180ms_ease-out]" aria-hidden="true">
                  {card.icon}
                </span>
              ) : (
                <span key="back" className="font-pixel text-2xl text-foreground/30" aria-hidden="true">
                  ?
                </span>
              )}
            </button>
          )
        })}
      </div>

      {done && (
        <div className="mt-5 text-center font-pixel" role="status">
          <p className="glow text-4xl text-phosphor">CLEAR! {moves}번 만에 성공</p>
          <p className="mt-1 text-xl text-foreground/80">
            {moves <= 12 ? '사진 같은 기억력!' : moves <= 18 ? '꽤 잘 외우시네요 ^^' : '다음 판엔 더 적게 뒤집어 봐요'}
          </p>
        </div>
      )}
      <div className="mt-4 flex justify-center">
        <PixelButton size="sm" variant="ghost" onClick={restart}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />새로 섞기
        </PixelButton>
      </div>
    </div>
  )
}
