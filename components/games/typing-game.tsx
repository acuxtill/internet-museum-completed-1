'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Keyboard, RotateCcw } from 'lucide-react'
import { PixelButton } from '@/components/pixel-button'
import { discover } from '@/lib/archive-store'
import { TYPING_ROUND, TYPING_SENTENCES, keystrokes, typingRank } from '@/lib/data/games'
import { usePersistentStore } from '@/lib/persistent-store'
import { gameStore } from '@/lib/stores'
import { cn } from '@/lib/utils'

type Phase = 'ready' | 'playing' | 'done'
type Result = { cpm: number; accuracy: number; seconds: number; rank: string }

function pickSentences() {
  return [...TYPING_SENTENCES].sort(() => Math.random() - 0.5).slice(0, TYPING_ROUND)
}

function matchCount(target: string, typed: string) {
  const a = [...target]
  const b = [...typed]
  return a.reduce((sum, char, index) => sum + (b[index] === char ? 1 : 0), 0)
}

export function TypingGame() {
  const [phase, setPhase] = useState<Phase>('ready')
  const [sentences, setSentences] = useState<string[]>(TYPING_SENTENCES.slice(0, TYPING_ROUND))
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [elapsed, setElapsed] = useState(0)
  const [result, setResult] = useState<Result | null>(null)
  const [games, setGames] = usePersistentStore(gameStore)
  const startedAt = useRef<number | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (phase !== 'playing') return
    const timer = window.setInterval(() => {
      if (startedAt.current) setElapsed(Date.now() - startedAt.current)
    }, 200)
    return () => window.clearInterval(timer)
  }, [phase])

  const start = () => {
    setSentences(pickSentences())
    setIndex(0)
    setTyped('')
    setHistory([])
    setElapsed(0)
    setResult(null)
    startedAt.current = null
    setPhase('playing')
    window.setTimeout(() => inputRef.current?.focus(), 0)
  }

  const finish = (allTyped: string[]) => {
    const ms = Math.max(1, Date.now() - (startedAt.current ?? Date.now()))
    const targetChars = sentences.reduce((sum, sentence) => sum + [...sentence].length, 0)
    const correct = sentences.reduce((sum, sentence, i) => sum + matchCount(sentence, allTyped[i] ?? ''), 0)
    const accuracy = Math.round((correct / targetChars) * 100)
    const strokes = allTyped.reduce((sum, text) => sum + keystrokes(text), 0)
    const cpm = Math.round((strokes / ms) * 60000 * (accuracy / 100))
    setResult({ cpm, accuracy, seconds: Math.round(ms / 100) / 10, rank: typingRank(cpm) })
    setPhase('done')
    setGames((prev) => ({ ...prev, typingBest: Math.max(prev.typingBest ?? 0, cpm) }))
    discover('typing-game')
  }

  const submitLine = () => {
    if (!typed.trim()) return
    const next = [...history, typed]
    setHistory(next)
    setTyped('')
    if (next.length >= sentences.length) finish(next)
    else setIndex(next.length)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return
    event.preventDefault()
    if (event.nativeEvent.isComposing || event.keyCode === 229) return
    submitLine()
  }

  const target = sentences[index] ?? ''
  const typedChars = [...typed]
  const liveCpm = elapsed > 0 ? Math.round(([...history, typed].reduce((sum, text) => sum + keystrokes(text), 0) / elapsed) * 60000) : 0

  return (
    <div className="border-2 border-phosphor/60 bg-black p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 font-pixel text-lg">
        <h2 className="flex items-center gap-2 text-2xl text-phosphor">
          <Keyboard className="h-5 w-5" aria-hidden="true" />
          {'타자연습 2001 (가짜)'}
        </h2>
        <p className="text-foreground/60">
          BEST <span className="text-warn">{games.typingBest ?? '---'}</span> CPM
        </p>
      </div>

      {phase === 'ready' && (
        <div className="py-10 text-center">
          <p className="font-pixel text-2xl text-foreground">문장 {TYPING_ROUND}개를 최대한 빠르고 정확하게!</p>
          <p className="mt-1 text-sm text-foreground/60">첫 글자를 입력하는 순간 시간이 측정됩니다. Enter로 다음 문장.</p>
          <PixelButton size="lg" className="mt-6" onClick={start}>
            START
          </PixelButton>
        </div>
      )}

      {phase === 'playing' && (
        <div className="py-6">
          <div className="flex justify-between font-pixel text-lg text-foreground/60">
            <span>
              {index + 1} / {sentences.length}
            </span>
            <span>
              {(elapsed / 1000).toFixed(1)}s · <span className="text-aqua">{liveCpm}</span> CPM
            </span>
          </div>
          <p className="mt-4 break-keep text-center font-mono text-xl leading-relaxed sm:text-2xl" aria-label={`입력할 문장: ${target}`}>
            {[...target].map((char, i) => {
              const typedChar = typedChars[i]
              const state = typedChar === undefined ? 'todo' : typedChar === char ? 'ok' : i === typedChars.length - 1 ? 'composing' : 'bad'
              return (
                <span
                  key={i}
                  aria-hidden="true"
                  className={cn(
                    state === 'todo' && 'text-foreground/50',
                    state === 'ok' && 'text-phosphor',
                    state === 'composing' && 'text-warn underline',
                    state === 'bad' && 'bg-error/20 text-error',
                  )}
                >
                  {char}
                </span>
              )
            })}
          </p>
          <label htmlFor="typing-input" className="sr-only">
            문장 입력
          </label>
          <input
            id="typing-input"
            ref={inputRef}
            value={typed}
            onChange={(event) => {
              if (!startedAt.current) startedAt.current = Date.now()
              setTyped(event.target.value)
            }}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            enterKeyHint={index + 1 === sentences.length ? 'done' : 'next'}
            spellCheck={false}
            className="mt-5 min-h-12 w-full border-2 border-phosphor/60 bg-crt px-3 font-mono text-lg text-foreground outline-none focus:border-phosphor"
            placeholder="여기에 입력하세요"
          />
          <div className="mt-3 flex justify-end">
            <PixelButton size="sm" variant="ghost" onClick={submitLine}>
              {index + 1 === sentences.length ? '완료' : '다음 ↵'}
            </PixelButton>
          </div>
        </div>
      )}

      {phase === 'done' && result && (
        <div className="py-8 text-center font-pixel" role="status">
          <p className="glitch-text glow text-5xl text-error" data-text="GAME OVER">
            GAME OVER
          </p>
          <dl className="mx-auto mt-6 grid max-w-xs grid-cols-2 gap-y-1 text-left text-2xl">
            <dt className="text-foreground/60">SPEED</dt>
            <dd className="text-right text-phosphor">{result.cpm} CPM</dd>
            <dt className="text-foreground/60">ACCURACY</dt>
            <dd className="text-right text-aqua">{result.accuracy}%</dd>
            <dt className="text-foreground/60">TIME</dt>
            <dd className="text-right text-foreground">{result.seconds}s</dd>
          </dl>
          <p className="mt-5 text-lg text-foreground/60">ARCHIVE RANK</p>
          <p className="glow text-4xl text-warn">{result.rank}</p>
          <PixelButton className="mt-6" onClick={start}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            다시 하기
          </PixelButton>
        </div>
      )}
    </div>
  )
}
