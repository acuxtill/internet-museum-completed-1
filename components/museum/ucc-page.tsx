'use client'

import { useState } from 'react'
import { Heart, Play, Wifi } from 'lucide-react'
import { discover, useDiscoverOnMount } from '@/lib/archive-store'
import { usePersistentStore } from '@/lib/persistent-store'
import { uccStore } from '@/lib/stores'

const VIDEOS = [
  { id: 'cat', title: '고양이가 키보드를 밟았다', views: 18234, duration: '01:12', desc: '240p에서도 표정은 선명했다.' },
  { id: 'school', title: '학교 컴퓨터실 몰래카메라', views: 9321, duration: '02:41', desc: '버퍼링 12번 후에야 본 명장면.' },
  { id: 'dance', title: '우리 반 장기자랑', views: 7412, duration: '03:08', desc: '업로드는 느렸지만 퍼지는 속도는 빨랐다.' },
]

export function UccPage() {
  useDiscoverOnMount('ucc')
  const [liked, setLiked] = usePersistentStore(uccStore)
  const [playing, setPlaying] = useState<string | null>(null)
  const toggleLike = (id: string) => { setLiked((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]); discover('ucc-recommend') }
  return <div className="mx-auto max-w-4xl p-4 sm:p-8"><header className="border-2 border-aqua/60 bg-black p-5"><p className="font-pixel text-lg text-aqua">UCC TV / 240p</p><h1 className="font-pixel text-5xl text-phosphor">USER CREATED CONTENT</h1><p className="mt-2 text-sm text-foreground/70">재생 버튼을 누르면 버퍼링을 기다리던 그 시절을 흉내 냅니다.</p></header><div className="mt-5 space-y-4">{VIDEOS.map((video) => { const isPlaying = playing === video.id; const isLiked = liked.includes(video.id); return <article key={video.id} className="border-2 border-foreground/20 bg-crt p-3 sm:p-4"><div className="relative aspect-video overflow-hidden border-2 border-aqua/40 bg-black"><div className="absolute inset-0 grid place-items-center"><div className="noise absolute inset-0 opacity-20" />{isPlaying ? <div className="relative z-10 text-center"><Wifi className="mx-auto h-10 w-10 animate-pulse text-aqua" /><p className="mt-2 font-pixel text-2xl text-aqua">BUFFERING... 74%</p><div className="mt-2 h-2 w-56 bg-foreground/20"><div className="h-full w-2/3 bg-aqua" /></div></div> : <button onClick={() => { setPlaying(video.id); discover('ucc-play') }} className="relative z-10 grid h-16 w-16 place-items-center border-2 border-aqua text-aqua hover:bg-aqua hover:text-black" aria-label={`${video.title} 재생`}><Play /></button>}</div></div><div className="mt-3 flex items-start justify-between gap-3"><div><h2 className="font-pixel text-2xl text-foreground">{video.title}</h2><p className="text-sm text-foreground/60">{video.desc}</p><p className="mt-1 text-xs text-foreground/40">조회 {video.views.toLocaleString()} · {video.duration}</p></div><button onClick={() => toggleLike(video.id)} className={`flex shrink-0 items-center gap-1 border px-3 py-2 font-pixel ${isLiked ? 'border-warn text-warn' : 'border-foreground/30 text-foreground/60'}`} aria-pressed={isLiked}><Heart className="h-4 w-4" fill={isLiked ? 'currentColor' : 'none'} /> 추천</button></div></article>})}</div></div>
}
