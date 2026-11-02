'use client'

import { useGlitchActive } from '@/lib/glitch'

const BARS = [
  { top: '8%', height: '6%', color: 'var(--phosphor)' },
  { top: '22%', height: '3%', color: 'var(--aqua)' },
  { top: '41%', height: '9%', color: '#ffffff' },
  { top: '58%', height: '2%', color: 'var(--error)' },
  { top: '71%', height: '7%', color: 'var(--phosphor)' },
  { top: '88%', height: '4%', color: 'var(--aqua)' },
]

export function GlitchTransition() {
  const active = useGlitchActive()
  if (!active) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
      <div className="glitch-overlay absolute inset-0" />
      <div className="noise absolute inset-0 opacity-40 mix-blend-screen" />
      {BARS.map((bar, index) => (
        <div
          key={index}
          className="glitch-bar absolute inset-x-0 opacity-60 mix-blend-screen"
          style={{ top: bar.top, height: bar.height, background: bar.color, animationDelay: `${index * 40}ms` }}
        />
      ))}
      <p className="glitch-text absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-pixel text-3xl text-phosphor" data-text="CONNECTING...">
        CONNECTING...
      </p>
    </div>
  )
}
