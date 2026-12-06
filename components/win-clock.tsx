'use client'

import { useEffect, useState } from 'react'

/** 작업 표시줄 오른쪽 시계 ("오후 3:42") */
export function WinClock() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const id = window.setInterval(() => setNow(new Date()), 30_000)
    return () => window.clearInterval(id)
  }, [])
  if (!now) return <span className="invisible">오후 00:00</span>
  const h = now.getHours()
  return (
    <time dateTime={now.toISOString()}>
      {h < 12 ? '오전' : '오후'} {h % 12 || 12}:{String(now.getMinutes()).padStart(2, '0')}
    </time>
  )
}
