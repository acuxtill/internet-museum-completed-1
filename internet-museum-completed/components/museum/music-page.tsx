'use client'

import { Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react'
import { useChiptune, chiptune, formatTime } from '@/lib/audio/chiptune-player'
import { discover, useDiscoverOnMount } from '@/lib/archive-store'
import { TRACKS } from '@/lib/data/tracks'
import { cn } from '@/lib/utils'

export function MusicPage() {
  useDiscoverOnMount('mp3-player')
  const player = useChiptune()
  const track = TRACKS[player.trackIndex]
  const progress = player.duration ? (player.position / player.duration) * 100 : 0
  return <div className="mx-auto max-w-3xl p-4 sm:p-8">
    <div className="border-2 border-win-light/70 bg-[#10151d] p-4 shadow-[6px_6px_0_#000]">
      <p className="font-pixel text-lg text-win-light">MP3 PLAYER / 128MB</p>
      <h1 className="font-pixel text-5xl text-phosphor">MUSIC</h1>
      <p className="mt-1 text-sm text-foreground/60">이 박물관의 음악은 브라우저에서 직접 합성됩니다.</p>
      <div className="mt-6 border-2 border-[#7aa5d6] bg-[#0a246a] p-4 text-white">
        <div className="flex items-center justify-between"><span className="text-xs tracking-widest text-win-light">NOW PLAYING</span><span className="font-pixel text-lg">{track.mood}</span></div>
        <div className="mt-5 text-center"><p className="font-pixel text-4xl">♪ {track.title} ♪</p><p className="mt-1 text-xs text-win-light">{track.artist}</p></div>
        <div className="mt-5 h-2 bg-black/50"><div className="h-full bg-warn" style={{ width: `${progress}%` }} /></div>
        <div className="mt-1 flex justify-between text-xs text-win-light"><span>{formatTime(player.position)}</span><span>{formatTime(player.duration)}</span></div>
        <div className="mt-4 flex items-center justify-center gap-2"><button onClick={() => { chiptune.prev(); discover('playlist-skip') }} className="win-bevel grid h-10 w-10 place-items-center bg-win text-black" aria-label="이전 곡"><SkipBack className="h-4 w-4" /></button><button onClick={() => { chiptune.toggle(); discover('chiptune-track') }} className="win-bevel grid h-12 w-12 place-items-center bg-win text-black" aria-label={player.playing ? '일시정지' : '재생'}>{player.playing ? <Pause /> : <Play />}</button><button onClick={() => { chiptune.next(); discover('playlist-skip') }} className="win-bevel grid h-10 w-10 place-items-center bg-win text-black" aria-label="다음 곡"><SkipForward className="h-4 w-4" /></button></div>
        <label className="mt-4 flex items-center gap-2 text-xs"><Volume2 className="h-4 w-4" /><input type="range" min="0" max="1" step="0.01" value={player.volume} onChange={(e) => chiptune.setVolume(Number(e.target.value))} className="w-full" aria-label="볼륨" /></label>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">{TRACKS.map((item, index) => <button key={item.id} onClick={() => { chiptune.select(index, true); discover('chiptune-track') }} className={cn('border px-3 py-3 text-left', player.trackIndex === index ? 'border-phosphor bg-phosphor/10' : 'border-foreground/20 hover:border-phosphor')}><span className="font-pixel text-xl text-foreground">{String(index + 1).padStart(2, '0')} {item.title}</span><span className="block text-xs text-foreground/50">{item.artist} · {item.bpm} BPM</span></button>)}</div>
    </div>
  </div>
}
