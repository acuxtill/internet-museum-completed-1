'use client'

import { useState } from 'react'
import { useDiscoverOnMount } from '@/lib/archive-store'
import { cn } from '@/lib/utils'
import { InternetQuiz } from './internet-quiz'
import { MemoryMatch } from './memory-match'
import { Minesweeper } from './minesweeper'
import { SichuanPuzzle } from './sichuan-puzzle'
import { TypingGame } from './typing-game'
import { WhackAMole } from './whack-a-mole'

const GAMES = [
  { id: 'typing', label: '타자 게임', year: '2002', Component: TypingGame },
  { id: 'quiz', label: '인터넷 퀴즈', year: '2005', Component: InternetQuiz },
  { id: 'mole', label: '두더지 잡기', year: '2003', Component: WhackAMole },
  { id: 'mines', label: '지뢰찾기', year: '2001', Component: Minesweeper },
  { id: 'memory', label: '짝맞추기', year: '2004', Component: MemoryMatch },
  { id: 'sichuan', label: '사천성', year: '2002', Component: SichuanPuzzle },
] as const

export function GameZone() {
  useDiscoverOnMount('game-zone')
  const [active, setActive] = useState<(typeof GAMES)[number]['id']>('typing')
  const Game = GAMES.find((game) => game.id === active)!.Component

  return (
    <div className="mx-auto max-w-3xl p-3 sm:p-6">
      <div className="text-center">
        <p className="font-pixel text-lg text-warn">★ INSERT COIN ★</p>
        <h1 className="glow font-pixel text-5xl leading-none text-phosphor sm:text-6xl">GAME ZONE</h1>
        <p className="mt-2 text-sm text-foreground/70">로딩바가 끝날 때까지 기다리던 플래시 게임의 추억. 이제는 바로 시작!</p>
      </div>

      <div role="tablist" aria-label="게임 선택" className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {GAMES.map((game) => (
          <button
            key={game.id}
            type="button"
            role="tab"
            id={`tab-${game.id}`}
            aria-selected={active === game.id}
            aria-controls={`panel-${game.id}`}
            onClick={() => setActive(game.id)}
            className={cn(
              'min-h-14 border-2 px-2 font-pixel text-xl transition-colors',
              active === game.id ? 'border-phosphor bg-phosphor text-black' : 'border-[#3a443d] text-foreground/80 hover:border-phosphor hover:text-phosphor',
            )}
          >
            {game.label}
            <span className="block text-base leading-none opacity-70">since {game.year}</span>
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} className="mt-4">
        <Game key={active} />
      </div>
    </div>
  )
}
