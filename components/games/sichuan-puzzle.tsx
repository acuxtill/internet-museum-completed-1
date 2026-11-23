'use client'

import { useEffect, useRef, useState } from 'react'
import { Lightbulb, RotateCcw, Shuffle, Puzzle } from 'lucide-react'
import { PixelButton } from '@/components/pixel-button'
import { discover } from '@/lib/archive-store'
import { shuffle } from '@/lib/data/games'
import { usePersistentStore } from '@/lib/persistent-store'
import { gameStore } from '@/lib/stores'
import { cn } from '@/lib/utils'

/** 패 종류: 만수·통수·삭수 1~9와 바람·삼원패 */
type Face = { top: string; bottom?: string; color: string }

const NUMERALS = ['一', '二', '三', '四', '五', '六', '七', '八', '九']
const FACES: Face[] = [
  ...NUMERALS.map((n) => ({ top: n, bottom: '萬', color: 'text-[#c0262d]' })),
  ...NUMERALS.map((_, i) => ({ top: String(i + 1), bottom: '筒', color: 'text-[#1f4fb5]' })),
  ...NUMERALS.map((_, i) => ({ top: String(i + 1), bottom: '索', color: 'text-[#16803c]' })),
  { top: '東', color: 'text-[#1b1b1b]' },
  { top: '南', color: 'text-[#1b1b1b]' },
  { top: '西', color: 'text-[#1b1b1b]' },
  { top: '北', color: 'text-[#1b1b1b]' },
  { top: '中', color: 'text-[#c0262d]' },
  { top: '發', color: 'text-[#16803c]' },
  { top: '白', color: 'text-[#1f4fb5]' },
]

const ROWS = 6
const COLS = 8
const KINDS = 12 // 12종 × 4장 = 48장
// 판 바깥에 한 칸씩 빈 테두리를 둬서 가장자리로 돌아가는 길도 허용한다
const GRID_R = ROWS + 2
const GRID_C = COLS + 2

type Point = { r: number; c: number }
type Status = 'idle' | 'playing' | 'won'

const at = (r: number, c: number) => r * GRID_C + c
const inside = (r: number, c: number) => r >= 0 && r < GRID_R && c >= 0 && c < GRID_C

function deal(): (number | null)[] {
  const kinds = shuffle(FACES.map((_, i) => i)).slice(0, KINDS)
  const tiles = shuffle(kinds.flatMap((k) => [k, k, k, k]))
  const board: (number | null)[] = Array(GRID_R * GRID_C).fill(null)
  let n = 0
  for (let r = 1; r <= ROWS; r++) for (let c = 1; c <= COLS; c++) board[at(r, c)] = tiles[n++]
  return board
}

/** a와 b 사이(양 끝 제외)가 모두 비었는지. 같은 행이나 열일 때만 쓴다 */
function clearLine(board: (number | null)[], a: Point, b: Point) {
  if (a.r === b.r) {
    const [from, to] = a.c < b.c ? [a.c, b.c] : [b.c, a.c]
    for (let c = from + 1; c < to; c++) if (board[at(a.r, c)] !== null) return false
    return true
  }
  if (a.c === b.c) {
    const [from, to] = a.r < b.r ? [a.r, b.r] : [b.r, a.r]
    for (let r = from + 1; r < to; r++) if (board[at(r, a.c)] !== null) return false
    return true
  }
  return false
}

const isEmpty = (board: (number | null)[], p: Point) => board[at(p.r, p.c)] === null

function oneCorner(board: (number | null)[], a: Point, b: Point): Point[] | null {
  for (const corner of [{ r: a.r, c: b.c }, { r: b.r, c: a.c }]) {
    if (isEmpty(board, corner) && clearLine(board, a, corner) && clearLine(board, corner, b)) return [a, corner, b]
  }
  return null
}

/** 꺾임 2번 이내로 이어지는 길을 찾는다. 없으면 null */
function findPath(board: (number | null)[], a: Point, b: Point): Point[] | null {
  if ((a.r === b.r || a.c === b.c) && clearLine(board, a, b)) return [a, b]
  const one = oneCorner(board, a, b)
  if (one) return one
  for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    let r = a.r + dr
    let c = a.c + dc
    while (inside(r, c) && board[at(r, c)] === null) {
      const rest = oneCorner(board, { r, c }, b)
      if (rest) return [a, ...rest]
      r += dr
      c += dc
    }
  }
  return null
}

function findMove(board: (number | null)[]): [Point, Point, Point[]] | null {
  const tiles: Point[] = []
  board.forEach((kind, i) => kind !== null && tiles.push({ r: Math.floor(i / GRID_C), c: i % GRID_C }))
  for (let i = 0; i < tiles.length; i++) {
    for (let j = i + 1; j < tiles.length; j++) {
      const a = tiles[i]
      const b = tiles[j]
      if (board[at(a.r, a.c)] !== board[at(b.r, b.c)]) continue
      const path = findPath(board, a, b)
      if (path) return [a, b, path]
    }
  }
  return null
}

/** 남은 패를 자리만 섞는다. 이어지는 짝이 하나 이상 생길 때까지 */
function reshuffle(board: (number | null)[]) {
  const slots = board.flatMap((kind, i) => (kind === null ? [] : [i]))
  for (let tries = 0; tries < 50; tries++) {
    const kinds = shuffle(slots.map((i) => board[i]))
    const next = [...board]
    slots.forEach((slot, n) => (next[slot] = kinds[n]))
    if (findMove(next)) return next
  }
  return board
}

function playableDeal() {
  let board = deal()
  while (!findMove(board)) board = deal()
  return board
}

export function SichuanPuzzle() {
  // 서버 렌더와 맞추려고 처음에는 빈 판, 마운트 후 패를 깐다
  const [board, setBoard] = useState<(number | null)[]>(() => Array(GRID_R * GRID_C).fill(null))
  const [selected, setSelected] = useState<Point | null>(null)
  const [path, setPath] = useState<Point[] | null>(null)
  const [hint, setHint] = useState<[Point, Point] | null>(null)
  const [hintsLeft, setHintsLeft] = useState(3)
  const [miss, setMiss] = useState<Point | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [seconds, setSeconds] = useState(0)
  const [notice, setNotice] = useState('')
  const [games, setGames] = usePersistentStore(gameStore)
  const startedAt = useRef(0)

  const newGame = () => {
    setBoard(playableDeal())
    setSelected(null)
    setPath(null)
    setHint(null)
    setHintsLeft(3)
    setStatus('idle')
    setSeconds(0)
    setNotice('')
  }

  useEffect(newGame, [])

  useEffect(() => {
    if (status !== 'playing') return
    const timer = window.setInterval(() => setSeconds(Math.floor((Date.now() - startedAt.current) / 1000)), 250)
    return () => window.clearInterval(timer)
  }, [status])

  const remaining = board.filter((kind) => kind !== null).length

  const pick = (p: Point) => {
    if (status === 'won' || board[at(p.r, p.c)] === null) return
    if (status === 'idle') {
      startedAt.current = Date.now()
      setStatus('playing')
    }
    setHint(null)
    setNotice('')
    if (!selected) return setSelected(p)
    if (selected.r === p.r && selected.c === p.c) return setSelected(null)

    const route = board[at(selected.r, selected.c)] === board[at(p.r, p.c)] ? findPath(board, selected, p) : null
    if (!route) {
      setMiss(p)
      window.setTimeout(() => setMiss(null), 300)
      setSelected(p)
      return
    }

    let next = [...board]
    next[at(selected.r, selected.c)] = null
    next[at(p.r, p.c)] = null
    setSelected(null)
    setPath(route)
    window.setTimeout(() => setPath(null), 350)

    if (next.every((kind) => kind === null)) {
      const time = Math.max(1, Math.floor((Date.now() - startedAt.current) / 1000))
      setBoard(next)
      setSeconds(time)
      setStatus('won')
      setGames((prev) => ({ ...prev, sichuanBest: prev.sichuanBest ? Math.min(prev.sichuanBest, time) : time }))
      discover('sichuan-puzzle')
      return
    }
    if (!findMove(next)) {
      next = reshuffle(next)
      setNotice('이을 수 있는 짝이 없어서 남은 패를 섞었어요!')
    }
    setBoard(next)
  }

  const showHint = () => {
    if (hintsLeft <= 0 || status === 'won') return
    const move = findMove(board)
    if (!move) return
    setHint([move[0], move[1]])
    setHintsLeft((n) => n - 1)
  }

  const manualShuffle = () => {
    if (status === 'won' || remaining === 0) return
    setBoard(reshuffle(board))
    setSelected(null)
    setHint(null)
    setNotice('남은 패를 섞었어요.')
  }

  const isSame = (a: Point | null, r: number, c: number) => !!a && a.r === r && a.c === c

  return (
    <div className="border-2 border-[#e8c872]/70 bg-black p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 font-pixel text-lg">
        <h2 className="flex items-center gap-2 text-2xl text-[#e8c872]">
          <Puzzle className="h-5 w-5" aria-hidden="true" />
          사천성 퍼즐
        </h2>
        <p className="text-foreground/60">
          BEST <span className="text-warn">{games.sichuanBest ?? '---'}</span>초
        </p>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-foreground/70">
        같은 그림 두 장을 골라 지우세요. 두 패 사이를 <b className="text-foreground">꺾임 두 번 이내</b>의 빈 길로 이을 수 있어야 해요. 판 바깥으로 돌아가도 돼요.
      </p>

      <div className="mt-3 flex justify-between font-pixel text-xl text-foreground/70">
        <span>
          남은 패 <span className="text-aqua">{remaining}</span>
        </span>
        <span>{seconds}s</span>
      </div>

      <div className="relative mx-auto mt-2 max-w-[34rem] bg-[#0f3b26] bg-dither p-1 sm:p-2">
        <div className="relative grid" style={{ gridTemplateColumns: `repeat(${GRID_C}, minmax(0, 1fr))` }}>
          {board.map((kind, i) => {
            const r = Math.floor(i / GRID_C)
            const c = i % GRID_C
            if (kind === null) return <div key={i} className="aspect-[3/4]" aria-hidden="true" />
            const face = FACES[kind]
            const isSelected = isSame(selected, r, c)
            const isHint = !!hint && (isSame(hint[0], r, c) || isSame(hint[1], r, c))
            return (
              <button
                key={i}
                type="button"
                onClick={() => pick({ r, c })}
                aria-label={`${face.top}${face.bottom ?? ''} 패`}
                aria-pressed={isSelected}
                className="aspect-[3/4] p-[2px] touch-manipulation"
              >
                <span
                  className={cn(
                    'flex h-full w-full select-none flex-col items-center justify-center rounded-[3px] border border-[#b9ad8f] bg-[#fbf6e6] font-bold leading-none shadow-[2px_2px_0_#6d6250] transition-transform',
                    face.color,
                    isSelected && '-translate-y-0.5 bg-[#ffe27a] ring-2 ring-warn',
                    isHint && 'animate-[blink_0.6s_steps(1)_infinite] ring-2 ring-aqua',
                    isSame(miss, r, c) && 'bg-[#ffb0b0]',
                  )}
                >
                  <span className={cn(face.bottom ? 'text-[clamp(0.8rem,3.4vw,1.25rem)]' : 'text-[clamp(1.1rem,5vw,1.9rem)]', face.top === '白' && 'rounded-sm border-2 border-[#1f4fb5] px-0.5 text-transparent')}>
                    {face.top}
                  </span>
                  {face.bottom && <span className="mt-0.5 text-[clamp(0.7rem,3vw,1.1rem)]">{face.bottom}</span>}
                </span>
              </button>
            )
          })}
          {path && (
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox={`0 0 ${GRID_C} ${GRID_R}`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polyline
                points={path.map((p) => `${p.c + 0.5},${p.r + 0.5}`).join(' ')}
                fill="none"
                stroke="#ffd23f"
                strokeWidth={4}
                vectorEffect="non-scaling-stroke"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      </div>

      <p className="mt-2 min-h-6 text-center text-sm text-warn" role="status">
        {status === 'won' ? '' : notice}
      </p>

      {status === 'won' && (
        <div className="text-center font-pixel" role="status">
          <p className="glow text-4xl text-phosphor">CLEAR! {seconds}초</p>
          <p className="mt-1 text-xl text-foreground/80">{seconds <= 120 ? '사천성 고수 인정!' : '패를 다 지웠어요 ^^ 다음엔 더 빨리!'}</p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <PixelButton size="sm" variant="aqua" onClick={showHint} disabled={hintsLeft <= 0 || status === 'won'}>
          <Lightbulb className="h-4 w-4" aria-hidden="true" />
          힌트 ({hintsLeft})
        </PixelButton>
        <PixelButton size="sm" variant="warn" onClick={manualShuffle} disabled={status === 'won'}>
          <Shuffle className="h-4 w-4" aria-hidden="true" />
          섞기
        </PixelButton>
        <PixelButton size="sm" variant="ghost" onClick={newGame}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />새 판
        </PixelButton>
      </div>
    </div>
  )
}
