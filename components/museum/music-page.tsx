'use client'

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Pause, Play, SkipBack, SkipForward, Square } from 'lucide-react'
import { chiptune, formatTime, getAnalyser, useChiptune } from '@/lib/audio/chiptune-player'
import { discover, useDiscoverOnMount } from '@/lib/archive-store'
import { TRACKS, trackLengthSeconds } from '@/lib/data/tracks'
import { cn } from '@/lib/utils'

/* ------------------------------------------------------------------ */
/* 공통: 윈도우 창 틀                                                     */
/* ------------------------------------------------------------------ */

function WindowFrame({ title, icon, children, className }: { title: string; icon: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn('win-bevel flex min-w-0 flex-col bg-win p-[3px] text-black', className)} aria-label={title}>
      <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#0a246a] to-[#3a6ea5] px-1.5 py-1 text-xs font-bold text-white">
        <span className="flex min-w-0 items-center gap-1.5">
          <span aria-hidden="true">{icon}</span>
          <span className="truncate">{title}</span>
        </span>
        <span aria-hidden="true" className="flex shrink-0 gap-0.5">
          {['_', '□', '×'].map((mark) => (
            <span key={mark} className="win-bevel grid h-4 w-4 place-items-center bg-win text-[10px] leading-none text-black">
              {mark}
            </span>
          ))}
        </span>
      </div>
      {children}
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 스펙트럼 막대 (실제 소리를 분석해서 움직임)                               */
/* ------------------------------------------------------------------ */

const BARS = 24
const SPEC_W = 192
const SPEC_H = 44

function Spectrum({ playing }: { playing: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const playingRef = useRef(playing)
  playingRef.current = playing

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const levels = new Array(BARS).fill(0)
    const peaks = new Array(BARS).fill(0)
    let data: Uint8Array<ArrayBuffer> | null = null
    let raf = 0

    const draw = () => {
      const analyser = getAnalyser()
      if (analyser && playingRef.current) {
        if (!data || data.length !== analyser.frequencyBinCount) data = new Uint8Array(analyser.frequencyBinCount)
        analyser.getByteFrequencyData(data)
      }
      ctx.fillStyle = '#000'
      ctx.fillRect(0, 0, SPEC_W, SPEC_H)
      const barW = SPEC_W / BARS
      for (let i = 0; i < BARS; i += 1) {
        // 낮은 음역대를 더 촘촘하게 보도록 로그 비슷하게 나눔
        const bin = data && playingRef.current ? Math.floor(Math.pow(i / BARS, 1.6) * data.length * 0.7) : -1
        const target = bin >= 0 && data ? data[bin] / 255 : 0
        levels[i] = Math.max(target, levels[i] - 0.04)
        peaks[i] = Math.max(levels[i], peaks[i] - 0.012)
        const h = Math.round(levels[i] * (SPEC_H - 4))
        for (let y = 0; y < h; y += 3) {
          const ratio = y / SPEC_H
          ctx.fillStyle = ratio > 0.75 ? '#ff5a3c' : ratio > 0.5 ? '#ffd23f' : '#3dff7f'
          ctx.fillRect(i * barW + 1, SPEC_H - 2 - y - 2, barW - 2, 2)
        }
        if (peaks[i] > 0.02) {
          ctx.fillStyle = '#c8ffd8'
          ctx.fillRect(i * barW + 1, SPEC_H - 4 - Math.round(peaks[i] * (SPEC_H - 4)), barW - 2, 1)
        }
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [])

  return <canvas ref={ref} width={SPEC_W} height={SPEC_H} className="block h-14 w-full" style={{ imageRendering: 'pixelated' }} aria-hidden="true" />
}

/* ------------------------------------------------------------------ */
/* 금속 느낌 버튼                                                        */
/* ------------------------------------------------------------------ */

function MetalButton({ label, onClick, children, active, wide }: { label: string; onClick: () => void; children: ReactNode; active?: boolean; wide?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={cn(
        'grid h-9 place-items-center rounded-[3px] border border-t-[#9aa3ad] border-l-[#9aa3ad] border-b-[#0d0f12] border-r-[#0d0f12] bg-gradient-to-b from-[#5b636d] to-[#30353c] text-[#e6edf3] shadow-[inset_0_1px_0_rgba(255,255,255,.15)] hover:from-[#68717c] active:translate-y-px active:from-[#30353c] active:to-[#5b636d]',
        wide ? 'w-12' : 'w-10',
      )}
    >
      {children}
    </button>
  )
}

function LedToggle({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className="flex h-7 items-center gap-1.5 rounded-[3px] border border-[#0d0f12] bg-[#1b1e22] px-2 font-pixel text-sm text-[#c9d1d9] hover:bg-[#262a30]"
    >
      <span className={cn('block h-1.5 w-1.5 rounded-full', on ? 'bg-[#3dff7f] shadow-[0_0_6px_#3dff7f]' : 'bg-[#3a3f45]')} aria-hidden="true" />
      {label}
    </button>
  )
}

/* ------------------------------------------------------------------ */
/* 페이지                                                              */
/* ------------------------------------------------------------------ */

const TOTAL_SECONDS = TRACKS.reduce((sum, track) => sum + trackLengthSeconds(track), 0)

export function MusicPage() {
  useDiscoverOnMount('mp3-player')
  const player = useChiptune()
  const track = TRACKS[player.trackIndex]
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(true)
  const [selected, setSelected] = useState(player.trackIndex)
  const [notice, setNotice] = useState('')
  const lastPosition = useRef(0)

  const goNext = () => {
    if (shuffle && TRACKS.length > 1) {
      let next = player.trackIndex
      while (next === player.trackIndex) next = Math.floor(Math.random() * TRACKS.length)
      chiptune.select(next)
    } else chiptune.next()
    discover('playlist-skip')
  }

  // 반복이 꺼져 있으면 한 바퀴 돌았을 때 다음 곡으로
  useEffect(() => {
    const previous = lastPosition.current
    lastPosition.current = player.position
    if (!player.playing || repeat) return
    if (previous > player.duration * 0.7 && player.position < previous - 1) goNext()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [player.position])

  useEffect(() => setSelected(player.trackIndex), [player.trackIndex])

  useEffect(() => {
    if (!notice) return
    const id = window.setTimeout(() => setNotice(''), 3000)
    return () => window.clearTimeout(id)
  }, [notice])

  const playIndex = (index: number) => {
    chiptune.select(index, true)
    discover('chiptune-track')
  }
  const onRowKey = (event: KeyboardEvent, index: number) => {
    if (event.key === 'Enter') playIndex(index)
  }

  const status = player.playing ? '▶' : player.position > 0 ? '❚❚' : '■'
  const fileName = `${String(player.trackIndex + 1).padStart(2, '0')}. ${track.title}.mp3`
  const title = `${player.trackIndex + 1}. ${track.title} - ${track.artist}  ***  `

  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-8">
      <header className="mb-5">
        <p className="font-pixel text-lg text-win-light">MP3 PLAYER / 128MB</p>
        <h1 className="font-pixel text-5xl leading-none text-phosphor">MUSIC</h1>
        <p className="mt-1 text-sm text-foreground/60">이 박물관의 음악은 모두 브라우저가 직접 연주하는 창작곡입니다. 재생목록을 더블클릭(휴대폰은 터치)해 보세요.</p>
      </header>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        {/* 플레이어 */}
        <WindowFrame title={`MP3 Player - ${fileName}`} icon="♫">
          <div className="rounded-sm border border-[#0d0f12] bg-gradient-to-b from-[#4a5059] via-[#2f343b] to-[#22262c] p-3">
            {/* LCD */}
            <div className="rounded-sm border-2 border-b-[#5b636d] border-l-[#0d0f12] border-r-[#5b636d] border-t-[#0d0f12] bg-black p-2.5 text-[#3dff7f] [text-shadow:0_0_6px_rgba(61,255,127,.55)]">
              <div className="flex items-start gap-3">
                <div className="shrink-0">
                  <p className="font-pixel text-sm leading-none text-[#3dff7f]/70" aria-hidden="true">
                    {status}
                  </p>
                  <p className="font-pixel text-5xl leading-none tabular-nums" aria-label={`재생 시간 ${formatTime(player.position)}`}>
                    {formatTime(player.position)}
                  </p>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="overflow-hidden whitespace-nowrap border border-[#3dff7f]/25 bg-[#03140a] px-1.5 py-0.5 font-pixel text-lg leading-tight">
                    <span className={cn('inline-block', player.playing ? 'marquee' : 'max-w-full truncate align-bottom')}>{title}</span>
                  </div>
                  <p className="mt-1 flex flex-wrap gap-x-3 font-pixel text-sm leading-tight text-[#3dff7f]/75">
                    <span>128 kbps</span>
                    <span>44 kHz</span>
                    <span>stereo</span>
                    <span className="text-[#ffd23f] [text-shadow:0_0_6px_rgba(255,210,63,.5)]">#{track.mood}</span>
                  </p>
                </div>
              </div>
              <div className="mt-2 border-t border-[#3dff7f]/15 pt-1.5">
                <Spectrum playing={player.playing} />
              </div>
            </div>

            {/* 재생 위치 */}
            <label className="mt-3 block">
              <span className="sr-only">재생 위치</span>
              <input
                type="range"
                min={0}
                max={player.duration || 1}
                step={0.1}
                value={player.position}
                onChange={(event) => chiptune.seek(Number(event.target.value))}
                className="h-2 w-full cursor-pointer accent-[#ffd23f]"
              />
            </label>

            {/* 버튼 */}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1">
                <MetalButton
                  label="이전 곡"
                  onClick={() => {
                    chiptune.prev()
                    discover('playlist-skip')
                  }}
                >
                  <SkipBack className="h-4 w-4" />
                </MetalButton>
                <MetalButton
                  label="재생"
                  wide
                  onClick={() => {
                    chiptune.play()
                    discover('chiptune-track')
                  }}
                >
                  <Play className="h-4 w-4" />
                </MetalButton>
                <MetalButton label="일시정지" onClick={() => chiptune.pause()}>
                  <Pause className="h-4 w-4" />
                </MetalButton>
                <MetalButton label="정지" onClick={() => chiptune.stop()}>
                  <Square className="h-3.5 w-3.5" />
                </MetalButton>
                <MetalButton label="다음 곡" onClick={goNext}>
                  <SkipForward className="h-4 w-4" />
                </MetalButton>
              </div>
              <div className="flex items-center gap-1">
                <LedToggle label="SHUF" on={shuffle} onClick={() => setShuffle((v) => !v)} />
                <LedToggle label="REP" on={repeat} onClick={() => setRepeat((v) => !v)} />
              </div>
              <label className="flex min-w-[140px] flex-1 items-center gap-2 font-pixel text-sm text-[#c9d1d9] sm:max-w-[200px]">
                VOL
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={player.volume}
                  onChange={(event) => chiptune.setVolume(Number(event.target.value))}
                  className="h-2 w-full cursor-pointer accent-[#3dff7f]"
                  aria-label="볼륨"
                />
              </label>
            </div>
          </div>

          {/* 상태 표시줄 */}
          <div className="mt-[3px] flex gap-[3px] text-[11px]">
            <span className="win-inset min-w-0 flex-1 truncate px-1.5 py-0.5">
              {player.playing ? '재생 중' : player.position > 0 ? '일시정지' : '정지'}: {track.title}
            </span>
            <span className="win-inset shrink-0 px-1.5 py-0.5 tabular-nums">
              {formatTime(player.position)} / {formatTime(player.duration)}
            </span>
            <span className="win-inset hidden shrink-0 px-1.5 py-0.5 sm:inline">128MB 중 127.9MB 사용</span>
          </div>
          {!player.supported && <p className="px-1.5 py-1 text-[11px] text-[#c0392b]">이 브라우저는 소리를 지원하지 않아요</p>}
        </WindowFrame>

        {/* 재생목록 */}
        <WindowFrame title="재생목록 - 내가 좋아하는 노래.m3u" icon="📄">
          <div className="win-inset m-[2px] bg-white">
            <ol className="max-h-[320px] overflow-y-auto py-0.5 font-mono text-xs" aria-label="재생목록 (더블클릭하면 재생)">
              {TRACKS.map((item, index) => {
                const current = index === player.trackIndex
                const isSelected = index === selected
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelected(index)
                        // 터치 화면에서는 더블클릭이 어려우니 한 번 터치로 바로 재생
                        if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) playIndex(index)
                      }}
                      onDoubleClick={() => playIndex(index)}
                      onKeyDown={(event) => onRowKey(event, index)}
                      aria-current={current ? 'true' : undefined}
                      aria-label={`${index + 1}. ${item.title} - ${item.artist}, ${formatTime(trackLengthSeconds(item))}${current ? ', 지금 곡' : ''}. 더블클릭 또는 Enter로 재생`}
                      className={cn(
                        'flex w-full items-center gap-1.5 px-1.5 py-2 text-left text-sm outline-none md:py-[3px] md:text-xs',
                        isSelected ? 'bg-[#0a246a] text-white' : current ? 'text-[#0a246a]' : 'text-black hover:bg-[#e8eef6]',
                        current && 'font-bold',
                      )}
                    >
                      <span className="w-3 shrink-0" aria-hidden="true">
                        {current && player.playing ? '▶' : ''}
                      </span>
                      <span className="min-w-0 flex-1 truncate">
                        {index + 1}. {item.title} - {item.artist}
                      </span>
                      <span className="shrink-0 tabular-nums">{formatTime(trackLengthSeconds(item))}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>
          <div className="flex flex-wrap items-center gap-1 p-1 text-xs md:text-[11px]">
            <button type="button" onClick={() => setNotice('용량이 부족합니다. (128MB 중 127.9MB 사용)')} className="win-bevel min-h-9 bg-win px-2 py-0.5 active:win-inset md:min-h-0">
              + 추가
            </button>
            <button type="button" onClick={() => setNotice('이 노래들은 지울 수 없어요. 너무 소중해서..')} className="win-bevel min-h-9 bg-win px-2 py-0.5 active:win-inset md:min-h-0">
              - 삭제
            </button>
            <button
              type="button"
              onClick={() => playIndex(selected)}
              className="win-bevel min-h-9 bg-win px-2 py-0.5 active:win-inset md:min-h-0"
            >
              ▶ 선택곡 재생
            </button>
            <span className="ml-auto shrink-0 tabular-nums text-[#333]">
              {TRACKS.length}곡 / {formatTime(TOTAL_SECONDS)}
            </span>
          </div>
          <p role="status" className="min-h-[22px] px-1.5 pb-1 text-[11px] text-[#c0392b]">
            {notice}
          </p>
        </WindowFrame>
      </div>
    </div>
  )
}
