'use client'

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import { Flag, RotateCcw } from 'lucide-react'
import { PixelButton } from '@/components/pixel-button'
import { discover } from '@/lib/archive-store'
import { usePersistentStore } from '@/lib/persistent-store'
import { gameStore } from '@/lib/stores'
import { cn } from '@/lib/utils'

type Cell = { mine: boolean; open: boolean; flag: boolean; near: number }
type Status = 'idle' | 'playing' | 'won' | 'lost'

const SIZE = 9
const MINES = 10
const NUMBER_COLORS = ['', 'text-[#0000ff]', 'text-[#007b00]', 'text-[#ff0000]', 'text-[#00007b]', 'text-[#7b0000]', 'text-[#007b7b]', 'text-black', 'text-[#7b7b7b]']

const emptyBoard = (): Cell[] => Array.from({ length: SIZE * SIZE }, () => ({ mine: false, open: false, flag: false, near: 0 }))

function neighbors(index: number) {
  const row = Math.floor(index / SIZE)
  const col = index % SIZE
  const result: number[] = []
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const r = row + dr
      const c = col + dc
      if ((dr || dc) && r >= 0 && r < SIZE && c >= 0 && c < SIZE) result.push(r * SIZE + c)
    }
  }
  return result
}

/** 첫 클릭한 칸과 그 주변에는 지뢰를 두지 않아서 매 판 시작이 열린다 */
function plantMines(safe: number): Cell[] {
  const board = emptyBoard()
  const banned = new Set([safe, ...neighbors(safe)])
  let planted = 0
  while (planted < MINES) {
    const pick = Math.floor(Math.random() * board.length)
    if (banned.has(pick) || board[pick].mine) continue
    board[pick].mine = true
    planted++
  }
  board.forEach((cell, i) => {
    cell.near = neighbors(i).filter((n) => board[n].mine).length
  })
  return board
}

function reveal(board: Cell[], start: number): Cell[] {
  const next = board.map((cell) => ({ ...cell }))
  const stack = [start]
  while (stack.length) {
    const i = stack.pop()!
    const cell = next[i]
    if (cell.open || cell.flag) continue
    cell.open = true
    if (!cell.mine && cell.near === 0) stack.push(...neighbors(i))
  }
  return next
}

export function Minesweeper() {
  const [board, setBoard] = useState<Cell[]>(emptyBoard)
  const [status, setStatus] = useState<Status>('idle')
  const [flagMode, setFlagMode] = useState(false)
  const [startedAt, setStartedAt] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [games, setGames] = usePersistentStore(gameStore)
  // 휴대폰: 칸을 길게 누르면 깃발 (iOS는 길게 눌러도 오른쪽 클릭이 안 생긴다)
  const press = useRef<{ timer: number | null; fired: boolean; touch: boolean }>({ timer: null, fired: false, touch: false })

  useEffect(() => {
    if (status !== 'playing') return
    const timer = window.setInterval(() => setSeconds(Math.min(999, Math.floor((Date.now() - startedAt) / 1000))), 250)
    return () => window.clearInterval(timer)
  }, [status, startedAt])

  const flags = board.filter((cell) => cell.flag).length

  const reset = () => {
    setBoard(emptyBoard())
    setStatus('idle')
    setSeconds(0)
  }

  const toggleFlag = (index: number) => {
    if (status === 'won' || status === 'lost' || board[index].open) return
    setBoard((prev) => prev.map((cell, i) => (i === index ? { ...cell, flag: !cell.flag } : cell)))
  }

  const open = (index: number) => {
    if (status === 'won' || status === 'lost') return
    if (flagMode) return toggleFlag(index)
    if (board[index].flag || board[index].open) return

    let current = board
    if (status === 'idle') {
      // 첫 클릭 전에 꽂아둔 깃발은 그대로 둔다
      current = plantMines(index).map((cell, i) => ({ ...cell, flag: board[i].flag }))
      setStartedAt(Date.now())
      setStatus('playing')
    }

    if (current[index].mine) {
      setBoard(current.map((cell, i) => ({ ...cell, open: cell.open || cell.mine, flag: i === index ? false : cell.flag })))
      setStatus('lost')
      return
    }

    const next = reveal(current, index)
    setBoard(next)
    if (next.filter((cell) => cell.open).length === SIZE * SIZE - MINES) {
      const time = Math.max(1, Math.round((Date.now() - (status === 'idle' ? Date.now() : startedAt)) / 1000))
      setSeconds(time)
      setStatus('won')
      setGames((prev) => ({ ...prev, mineBest: prev.mineBest ? Math.min(prev.mineBest, time) : time }))
      discover('minesweeper')
    }
  }

  const onContextMenu = (event: MouseEvent, index: number) => {
    event.preventDefault()
    // 안드로이드는 길게 누르면 contextmenu도 보내므로, 터치일 땐 타이머 쪽에서만 처리
    if (press.current.touch) return
    toggleFlag(index)
  }

  const cancelPress = () => {
    if (press.current.timer !== null) window.clearTimeout(press.current.timer)
    press.current.timer = null
  }

  const onPointerDown = (event: PointerEvent, index: number) => {
    press.current.touch = event.pointerType !== 'mouse'
    press.current.fired = false
    if (!press.current.touch) return
    cancelPress()
    press.current.timer = window.setTimeout(() => {
      press.current.timer = null
      press.current.fired = true
      toggleFlag(index)
      navigator.vibrate?.(15)
    }, 420)
  }

  const onCellClick = (index: number) => {
    // 길게 눌러 깃발을 꽂은 직후 따라오는 클릭은 무시
    if (press.current.fired) {
      press.current.fired = false
      return
    }
    open(index)
  }

  const face = status === 'lost' ? '😵' : status === 'won' ? '😎' : '🙂'

  return (
    <div className="border-2 border-[#9a9a9a]/60 bg-black p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 font-pixel text-lg">
        <h2 className="flex items-center gap-2 text-2xl text-foreground">
          <Flag className="h-5 w-5 text-error" aria-hidden="true" />
          지뢰찾기
        </h2>
        <p className="text-foreground/60">
          BEST <span className="text-warn">{games.mineBest ?? '---'}</span>초
        </p>
      </div>
      <p className="mt-2 text-sm text-foreground/70">
        9×9 칸에 지뢰 10개. 숫자는 주변 8칸의 지뢰 수예요. 깃발은 오른쪽 클릭, 휴대폰에서는 칸을 길게 누르거나 깃발 모드로 꽂으세요.
      </p>

      <div className="mx-auto mt-4 w-fit win-bevel bg-win p-2 font-mono text-black">
        <div className="win-inset mb-2 flex items-center justify-between gap-6 bg-win px-2 py-1">
          <span className="min-w-[3.2rem] bg-black px-1 text-center font-pixel text-2xl text-error" aria-label={`남은 지뢰 ${MINES - flags}개`}>
            {String(MINES - flags).padStart(3, '0')}
          </span>
          <button type="button" onClick={reset} className="win-bevel grid h-9 w-9 place-items-center bg-win text-xl active:win-inset" aria-label="새 게임">
            {face}
          </button>
          <span className="min-w-[3.2rem] bg-black px-1 text-center font-pixel text-2xl text-error" aria-label={`경과 시간 ${seconds}초`}>
            {String(seconds).padStart(3, '0')}
          </span>
        </div>
        <div className="win-inset grid grid-cols-9" role="grid" aria-label="지뢰찾기 판">
          {board.map((cell, i) => {
            const shown = cell.open
            return (
              <button
                key={i}
                type="button"
                onClick={() => onCellClick(i)}
                onPointerDown={(event) => onPointerDown(event, i)}
                onPointerUp={cancelPress}
                onPointerLeave={cancelPress}
                onPointerCancel={cancelPress}
                onContextMenu={(event) => onContextMenu(event, i)}
                aria-label={
                  shown ? (cell.mine ? '지뢰' : cell.near ? `주변 지뢰 ${cell.near}개` : '빈 칸') : cell.flag ? '깃발 꽂힌 칸' : '닫힌 칸'
                }
                className={cn(
                  'grid h-8 w-8 select-none place-items-center text-lg font-bold leading-none [-webkit-touch-callout:none] sm:h-9 sm:w-9',
                  shown ? 'border border-[#7b7b7b]/60 bg-[#c0c0c0]' : 'win-bevel bg-win active:win-inset',
                  shown && cell.mine && 'bg-error',
                  shown && !cell.mine && NUMBER_COLORS[cell.near],
                )}
              >
                {shown ? (cell.mine ? '💣' : cell.near || '') : cell.flag ? '🚩' : ''}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <PixelButton size="sm" variant={flagMode ? 'danger' : 'ghost'} onClick={() => setFlagMode((value) => !value)} aria-pressed={flagMode}>
          🚩 깃발 모드 {flagMode ? 'ON' : 'OFF'}
        </PixelButton>
        <PixelButton size="sm" variant="ghost" onClick={reset}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />새 판
        </PixelButton>
      </div>

      {(status === 'won' || status === 'lost') && (
        <p role="status" className={cn('mt-4 text-center font-pixel text-3xl', status === 'won' ? 'text-phosphor' : 'text-error')}>
          {status === 'won' ? `클리어! ${seconds}초` : '펑! 지뢰를 밟았어요'}
        </p>
      )}
    </div>
  )
}
