'use client'

import { useState } from 'react'
import { Clock } from 'lucide-react'
import { cn } from '@/lib/utils'

const ERAS = [
  { year: 1998, title: '모뎀의 시대', text: '전화선을 통해 접속하던 PC통신. 텍스트와 번호 명령어가 인터넷의 얼굴이었다.', tags: ['PC통신', 'BBS', '모뎀'] },
  { year: 2001, title: '개인 홈페이지', text: '나모 웹에디터와 카운터, 반짝이는 GIF로 나만의 공간을 만들었다.', tags: ['홈페이지', '방명록', 'GIF'] },
  { year: 2004, title: '미니홈피와 블로그', text: '일촌, 도토리, BGM, 오늘의 기분. 일상을 인터넷에 남기는 방식이 바뀌었다.', tags: ['미니홈피', '블로그', 'BGM'] },
  { year: 2006, title: 'UCC와 플래시', text: '직접 만든 영상과 게임이 빠르게 퍼졌다. 240p와 버퍼링도 추억이 되었다.', tags: ['UCC', '플래시', '웹게임'] },
  { year: 2010, title: '스마트폰의 등장', text: '웹은 책상 위에서 주머니 속으로 이동했다. SNS와 모바일 서비스가 일상이 되었다.', tags: ['스마트폰', 'SNS', '모바일'] },
  { year: 2026, title: '인터넷 이후의 인터넷', text: 'AI와 개인화, 짧은 영상과 생성형 콘텐츠. 웹은 계속 새로운 모습을 만든다.', tags: ['AI', '개인화', '생성형'] },
]

export function TimelinePage() {
  const [active, setActive] = useState(2)
  const era = ERAS[active]
  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-8">
      <header className="border-2 border-aqua/60 bg-black p-5">
        <p className="font-pixel text-lg text-aqua">ARCHIVE CHRONOLOGY</p>
        <h1 className="glow font-pixel text-5xl text-phosphor">INTERNET TIMELINE</h1>
        <p className="mt-2 text-sm text-foreground/70">연도를 움직이면 인터넷의 표정이 바뀝니다.</p>
      </header>
      <div className="mt-8 overflow-x-auto pb-4">
        <div className="relative min-w-[760px] px-4 pt-8">
          <div className="absolute left-4 right-4 top-[55px] h-0.5 bg-phosphor/40" />
          <div className="relative flex justify-between">
            {ERAS.map((item, index) => (
              <button key={item.year} type="button" onClick={() => setActive(index)} aria-pressed={active === index} className="group flex w-28 flex-col items-center">
                <span className={cn('z-10 grid h-7 w-7 place-items-center border-2 bg-black font-pixel text-xs', active === index ? 'border-phosphor bg-phosphor text-black' : 'border-phosphor/50 text-phosphor')}>{index + 1}</span>
                <span className={cn('mt-3 font-pixel text-xl', active === index ? 'text-phosphor' : 'text-foreground/60')}>{item.year}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <article className="mt-4 border-2 border-phosphor/50 bg-crt p-5 sm:p-8">
        <div className="flex items-center gap-3"><Clock className="h-6 w-6 text-warn" /><p className="font-pixel text-xl text-warn">{era.year}</p></div>
        <h2 className="mt-3 font-pixel text-4xl text-phosphor">{era.title}</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-foreground/80">{era.text}</p>
        <div className="mt-6 flex flex-wrap gap-2">{era.tags.map((tag) => <span key={tag} className="border border-aqua/50 px-3 py-1 font-pixel text-lg text-aqua">#{tag}</span>)}</div>
      </article>
    </div>
  )
}
