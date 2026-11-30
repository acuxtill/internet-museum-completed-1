'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Heart, Pause, Play, RotateCcw, Square, Wifi } from 'lucide-react'
import { discover, useDiscoverOnMount } from '@/lib/archive-store'
import { usePersistentStore } from '@/lib/persistent-store'
import { uccStore } from '@/lib/stores'
import { formatTime } from '@/lib/audio/chiptune-player'

/**
 * Every "video" here is an original pixel animation drawn in code on a tiny
 * 160x90 canvas (scaled up for that 240p feel) — no external footage.
 */
const W = 160
const H = 90

type Scene = (ctx: CanvasRenderingContext2D, t: number) => void

type Video = {
  id: string
  title: string
  views: number
  seconds: number
  desc: string
  scene: Scene
  /** 그 시절처럼 한참 버퍼링한 뒤에야 재생된다. */
  buffering?: boolean
}

function painter(ctx: CanvasRenderingContext2D) {
  return (color: string, x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = color
    ctx.fillRect(Math.round(x), Math.round(y), w, h)
  }
}

function caption(ctx: CanvasRenderingContext2D, text: string) {
  ctx.font = '7px monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  const width = ctx.measureText(text).width + 6
  ctx.fillStyle = 'rgba(0,0,0,0.75)'
  ctx.fillRect(W / 2 - width / 2, H - 12, width, 10)
  ctx.fillStyle = '#ffffff'
  ctx.fillText(text, W / 2, H - 11)
  ctx.textAlign = 'left'
}

const CAT_TEXT =
  'asdfjkl;;;;;;;;;;jjjjjjjjjjkkkkkkkk gggggggg;;;;;; 22222222222 qwerqwerqwer ........ ;lkjhgfdsa nnnnnnnnnnnnn '

const drawCat: Scene = (ctx, t) => {
  const r = painter(ctx)
  r('#241b3a', 0, 0, W, H)
  // window with moon
  r('#3b2f5c', 8, 6, 24, 20)
  r('#f5e6a8', 22, 9, 5, 5)
  // monitor
  r('#bdb6a8', 48, 6, 64, 44)
  r('#0a2340', 52, 10, 56, 34)
  r('#bdb6a8', 74, 50, 12, 6)
  // typed gibberish on screen (last 4 lines)
  const typed = CAT_TEXT.slice(0, Math.floor(t * 5) % CAT_TEXT.length)
  const lines: string[] = []
  for (let i = 0; i < typed.length; i += 11) lines.push(typed.slice(i, i + 11))
  ctx.fillStyle = '#7cfc9a'
  ctx.font = '6px monospace'
  ctx.textBaseline = 'top'
  lines.slice(-4).forEach((line, i) => ctx.fillText(line, 54, 12 + i * 8))
  if (Math.floor(t * 2) % 2 === 0) r('#7cfc9a', 54 + (lines.at(-1)?.length ?? 0) * 3.6, 12 + (Math.min(lines.length, 4) - 1) * 8, 3, 6)
  // desk + keyboard
  r('#6b4a32', 0, 62, W, 28)
  r('#d8d4cc', 36, 64, 88, 14)
  for (let row = 0; row < 3; row += 1)
    for (let col = 0; col < 14; col += 1) r('#a9a49a', 38 + col * 6, 66 + row * 4, 5, 3)
  // cat walks back and forth across the keyboard
  const span = 70
  const p = (t * 12) % (span * 2)
  const cx = 45 + (p < span ? p : span * 2 - p)
  const dir = p < span ? 1 : -1
  const step = Math.floor(t * 6) % 2
  r('#ffffff', cx - 6 + step * 8, 66 + step * 4, 5, 3) // pressed key
  r('#d88a30', cx - 6, 62, 2, step ? 3 : 2)
  r('#d88a30', cx + 4, 62, 2, step ? 2 : 3)
  r('#f0a040', cx - 8, 55, 16, 8)
  r('#c87a28', cx - 4, 55, 2, 8)
  r('#c87a28', cx + 1, 55, 2, 8)
  const hx = dir > 0 ? cx + 6 : cx - 14
  r('#f0a040', hx, 50, 8, 7)
  r('#f0a040', hx, 48, 2, 2)
  r('#f0a040', hx + 6, 48, 2, 2)
  r('#222222', hx + 2, 52, 1, 1)
  r('#222222', hx + 5, 52, 1, 1)
  r('#ff9aa8', hx + 3, 54, 2, 1)
  const tx = dir > 0 ? cx - 10 : cx + 8
  r('#f0a040', tx, 48 + step, 2, 9)
  const beat = t % 10
  if (beat < 3) caption(ctx, '냥...?')
  else if (beat > 6 && beat < 9) caption(ctx, '(과제 파일 저장 안 했는데)')
}

const drawDance: Scene = (ctx, t) => {
  const r = painter(ctx)
  const beat = Math.floor(Math.max(0, t) * 2.5)
  r('#1a1030', 0, 0, W, H)
  // banner
  r('#c0392b', 40, 4, 80, 12)
  ctx.fillStyle = '#ffffff'
  ctx.font = '7px monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  ctx.fillText('2반 장기자랑', W / 2, 6)
  ctx.textAlign = 'left'
  // spotlights
  const lights = ['#ff4fd8', '#4fe3ff', '#fff27a']
  ctx.globalAlpha = 0.18
  ;[50, 80, 110].forEach((x, i) => {
    ctx.fillStyle = lights[(beat + i) % 3]
    ctx.beginPath()
    ctx.moveTo(x - 3 + (i - 1) * 20, 0)
    ctx.lineTo(x - 14, 60)
    ctx.lineTo(x + 14, 60)
    ctx.closePath()
    ctx.fill()
  })
  ctx.globalAlpha = 1
  // stage
  r('#8b5a2b', 0, 58, W, 14)
  r('#6e4521', 0, 58, W, 2)
  // dancers
  const shirts = ['#3a7bd5', '#e94e77', '#2ecc71']
  ;[50, 80, 110].forEach((x, i) => {
    const pose = (beat + i) % 4
    const y = 58 - (pose % 2 === 1 ? 2 : 0)
    r('#f2c9a0', x - 3, y - 31, 6, 6)
    r('#222222', x - 3, y - 32, 6, 2)
    r(shirts[i], x - 2, y - 25, 4, 12)
    const spread = pose % 2 === 1 ? 2 : 0
    r('#333366', x - 3 - spread, y - 13, 2, 13)
    r('#333366', x + 1 + spread, y - 13, 2, 13)
    ctx.strokeStyle = '#f2c9a0'
    ctx.lineWidth = 2
    const hands: [number, number][][] = [
      [[-7, -32], [7, -32]],
      [[-8, -23], [8, -23]],
      [[-6, -31], [7, -17]],
      [[-6, -16], [6, -16]],
    ]
    hands[pose].forEach(([dx, dy]) => {
      ctx.beginPath()
      ctx.moveTo(x, y - 23)
      ctx.lineTo(x + dx, y + dy)
      ctx.stroke()
    })
  })
  // confetti
  for (let i = 0; i < 18; i += 1) {
    r(lights[i % 3], (i * 37 + Math.sin(t + i) * 4 + W) % W, (t * 18 + i * 13) % 58, 2, 2)
  }
  // audience heads bobbing
  r('#0d0d0d', 0, 72, W, 18)
  for (let i = 0; i < 10; i += 1) r('#2a2a2a', 6 + i * 16, 76 - ((beat + i) % 2) * 2, 9, 9)
  if (t % 12 > 8) caption(ctx, '(선생님 표정 주목)')
}

const drawLab: Scene = (ctx, t) => {
  const r = painter(ctx)
  r('#3d4a3f', 0, 0, W, H)
  r('#5d6b5f', 0, 0, W, 20)
  // 뒤쪽 문 + 복도를 지나가는 선생님 실루엣
  r('#4a3a2a', 128, 4, 22, 16)
  const walk = (t * 9) % 60
  if (walk < 22) {
    const tx = 128 + walk
    r('#1c1c1c', tx, 7, 4, 4)
    r('#1c1c1c', tx - 1, 11, 6, 9)
  }
  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < 5; col += 1) {
      const x = 8 + col * 30 + row * 6
      const y = 26 + row * 28
      const i = row * 5 + col
      r('#cfc8b8', x, y, 22, 16)
      // 몇몇 모니터는 몰래 게임 중 (깜빡깜빡)
      const gaming = (i === 2 || i === 6) && Math.floor(t * 3 + i) % 2 === 0
      r(gaming ? '#2f7a3a' : '#203a5a', x + 2, y + 2, 18, 11)
      r('#8a7a62', x - 4, y + 18, 30, 4)
      // 학생 뒤통수 (선생님이 지나가면 다 같이 고개를 숙인다)
      const duck = walk < 22 ? 3 : 0
      r('#151515', x + 7, y + 13 + duck, 8, 6)
    }
  }
  // 흐릿한 저화질 느낌
  ctx.fillStyle = 'rgba(20,20,20,0.45)'
  ctx.fillRect(0, 0, W, H)
  // 녹화 중 표시
  if (Math.floor(t * 2) % 2 === 0) r('#ff3b3b', 6, 5, 4, 4)
  ctx.fillStyle = '#ffffff'
  ctx.font = '6px monospace'
  ctx.textBaseline = 'top'
  ctx.fillText('REC', 12, 4)
  if (walk < 22) caption(ctx, '(쉿!! 선생님 온다)')
}

const VIDEOS: Video[] = [
  { id: 'cat', title: '고양이가 키보드를 밟았다', views: 18234, seconds: 72, desc: '240p에서도 표정은 선명했다.', scene: drawCat },
  { id: 'school', title: '학교 컴퓨터실 몰래카메라', views: 9321, seconds: 161, desc: '버퍼링 12번 후에야 본 명장면.', scene: drawLab, buffering: true },
  { id: 'dance', title: '우리 반 장기자랑', views: 7412, seconds: 188, desc: '업로드는 느렸지만 퍼지는 속도는 빨랐다.', scene: drawDance },
]

function useCanvasScene(scene: Scene, time: number) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const ctx = ref.current?.getContext('2d')
    if (ctx) scene(ctx, time)
  }, [scene, time])
  return ref
}

function VideoPlayer({ video, onStop }: { video: Video; onStop: () => void }) {
  const [time, setTime] = useState(0)
  const [paused, setPaused] = useState(false)
  const timeRef = useRef(0)
  const canvasRef = useCanvasScene(video.scene, time)
  const ended = time >= video.seconds

  useEffect(() => {
    if (paused || ended) return
    let raf = 0
    let last = performance.now()
    const loop = (now: number) => {
      // rAF 시각이 effect에서 잰 시각보다 살짝 이를 수 있어서 음수가 되지 않게 막는다
      timeRef.current = Math.min(video.seconds, timeRef.current + Math.max(0, now - last) / 1000)
      last = now
      setTime(timeRef.current)
      if (timeRef.current < video.seconds) raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [paused, ended, video.seconds])

  const seekTo = (value: number) => {
    timeRef.current = Math.max(0, Math.min(video.seconds, value))
    setTime(timeRef.current)
  }

  return (
    <div className="absolute inset-0 flex flex-col">
      <div className="relative flex-1">
        <canvas ref={canvasRef} width={W} height={H} className="h-full w-full" style={{ imageRendering: 'pixelated' }} />
        <div className="noise pointer-events-none absolute inset-0 opacity-10" />
        <span className="absolute left-2 top-2 bg-black/60 px-1 font-pixel text-xs text-aqua">240p</span>
        {ended && (
          <div className="absolute inset-0 grid place-items-center bg-black/70">
            <button onClick={() => seekTo(0)} className="flex items-center gap-2 border-2 border-aqua px-4 py-2 font-pixel text-aqua hover:bg-aqua hover:text-black">
              <RotateCcw className="h-4 w-4" /> 다시 보기
            </button>
          </div>
        )}
      </div>
      <div className="flex items-center gap-2 bg-black/90 px-2 py-1.5">
        <button onClick={() => (ended ? seekTo(0) : setPaused((p) => !p))} className="text-aqua" aria-label={paused || ended ? '재생' : '일시정지'}>
          {paused || ended ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </button>
        <button onClick={onStop} className="text-aqua" aria-label="정지">
          <Square className="h-4 w-4" />
        </button>
        <button
          className="relative h-2 flex-1 bg-foreground/20"
          aria-label="재생 위치 이동"
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect()
            seekTo(((event.clientX - rect.left) / rect.width) * video.seconds)
          }}
        >
          <span className="absolute inset-y-0 left-0 bg-aqua" style={{ width: `${(time / video.seconds) * 100}%` }} />
        </button>
        <span className="font-pixel text-xs text-aqua tabular-nums">
          {formatTime(time)} / {formatTime(video.seconds)}
        </span>
      </div>
    </div>
  )
}

/** 버퍼링 시간표: 74%까지 차오르다 한동안 멈추고, 다시 차올라 100%가 되면 재생 */
const STALL_FROM = 4
const STALL_UNTIL = 7.5
const BUFFER_DONE = 9.5

function bufferPercent(elapsed: number) {
  if (elapsed < STALL_FROM) return Math.floor((elapsed / STALL_FROM) * 74)
  if (elapsed < STALL_UNTIL) return 74
  return Math.min(100, Math.floor(74 + ((elapsed - STALL_UNTIL) / (BUFFER_DONE - STALL_UNTIL)) * 26))
}

function BufferingPlayer({ video, onStop, onReady }: { video: Video; onStop: () => void; onReady: () => void }) {
  const [elapsed, setElapsed] = useState(0)
  const canvasRef = useCanvasScene(video.scene, 0)
  useEffect(() => {
    const id = window.setInterval(() => setElapsed((e) => e + 0.5), 500)
    return () => window.clearInterval(id)
  }, [])
  const pct = bufferPercent(elapsed)
  const stalled = elapsed >= STALL_FROM && elapsed < STALL_UNTIL
  const retries = 1 + Math.floor(elapsed / 3)

  useEffect(() => {
    if (pct < 100) return
    const id = window.setTimeout(onReady, 400)
    return () => window.clearTimeout(id)
  }, [pct, onReady])

  return (
    <div className="absolute inset-0">
      <canvas ref={canvasRef} width={W} height={H} className="h-full w-full blur-[1px]" style={{ imageRendering: 'pixelated' }} />
      <div className="noise pointer-events-none absolute inset-0 opacity-20" />
      <div className="absolute inset-0 grid place-items-center p-2">
        <div className="text-center">
          <Wifi className="mx-auto h-8 w-8 animate-pulse text-aqua sm:h-10 sm:w-10" />
          <p className="mt-2 font-pixel text-xl text-aqua sm:text-2xl">{pct >= 100 ? '재생 준비 완료!' : `BUFFERING... ${pct}%`}</p>
          <div className="mx-auto mt-2 h-2 w-40 bg-foreground/20 sm:w-56">
            <div className="h-full bg-aqua transition-all" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-2 font-pixel text-sm text-foreground/70">
            {stalled ? '56K 모뎀이 열심히 받는 중... 조금만 기다려 주세요' : `버퍼링 ${retries}번째...`}
          </p>
          {pct < 100 && (
            <button onClick={onStop} className="mt-3 border border-aqua/60 px-3 py-1 font-pixel text-sm text-aqua hover:bg-aqua hover:text-black">
              포기하기
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

/** 버퍼링을 다 견디면 진짜로 재생된다 */
function BufferThenPlay({ video, onStop }: { video: Video; onStop: () => void }) {
  const [ready, setReady] = useState(false)
  const markReady = useCallback(() => setReady(true), [])
  return ready ? <VideoPlayer video={video} onStop={onStop} /> : <BufferingPlayer video={video} onStop={onStop} onReady={markReady} />
}

export function UccPage() {
  useDiscoverOnMount('ucc')
  const [liked, setLiked] = usePersistentStore(uccStore)
  const [playing, setPlaying] = useState<string | null>(null)
  const toggleLike = (id: string) => {
    setLiked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
    discover('ucc-recommend')
  }
  return (
    <div className="mx-auto max-w-4xl p-4 sm:p-8">
      <header className="border-2 border-aqua/60 bg-black p-5">
        <p className="font-pixel text-lg text-aqua">UCC TV / 240p</p>
        <h1 className="font-pixel text-5xl text-phosphor">USER CREATED CONTENT</h1>
        <p className="mt-2 text-sm text-foreground/70">재생 버튼을 누르면 그 시절 240p 영상이 재생됩니다. 물론 한참 버퍼링이 걸리는 영상도 있어요.</p>
      </header>
      <div className="mt-5 space-y-4">
        {VIDEOS.map((video) => {
          const isPlaying = playing === video.id
          const isLiked = liked.includes(video.id)
          const stop = () => setPlaying(null)
          return (
            <article key={video.id} className="border-2 border-foreground/20 bg-crt p-3 sm:p-4">
              <div className="relative aspect-video overflow-hidden border-2 border-aqua/40 bg-black">
                {isPlaying ? (
                  video.buffering ? (
                    <BufferThenPlay video={video} onStop={stop} />
                  ) : (
                    <VideoPlayer video={video} onStop={stop} />
                  )
                ) : (
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="noise absolute inset-0 opacity-20" />
                    <button
                      onClick={() => {
                        setPlaying(video.id)
                        discover('ucc-play')
                      }}
                      className="relative z-10 grid h-16 w-16 place-items-center border-2 border-aqua text-aqua hover:bg-aqua hover:text-black"
                      aria-label={`${video.title} 재생`}
                    >
                      <Play />
                    </button>
                  </div>
                )}
              </div>
              <div className="mt-3 flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-pixel text-2xl text-foreground">{video.title}</h2>
                  <p className="text-sm text-foreground/60">{video.desc}</p>
                  <p className="mt-1 text-xs text-foreground/40">
                    조회 {video.views.toLocaleString()} · {formatTime(video.seconds)}
                  </p>
                </div>
                <button
                  onClick={() => toggleLike(video.id)}
                  className={`flex shrink-0 items-center gap-1 border px-3 py-2 font-pixel ${isLiked ? 'border-warn text-warn' : 'border-foreground/30 text-foreground/60'}`}
                  aria-pressed={isLiked}
                >
                  <Heart className="h-4 w-4" fill={isLiked ? 'currentColor' : 'none'} /> 추천
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
