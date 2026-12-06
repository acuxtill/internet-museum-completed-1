import type { BuildingShape, Place } from '@/lib/data/places'
import { cn } from '@/lib/utils'

export const ACCENTS: Record<Place['accent'], { text: string; border: string; bg: string; hex: string; hoverBg: string }> = {
  phosphor: { text: 'text-phosphor', border: 'border-phosphor', bg: 'bg-phosphor', hex: 'var(--phosphor)', hoverBg: 'group-hover:bg-phosphor group-focus-visible:bg-phosphor' },
  aqua: { text: 'text-aqua', border: 'border-aqua', bg: 'bg-aqua', hex: 'var(--aqua)', hoverBg: 'group-hover:bg-aqua group-focus-visible:bg-aqua' },
  warn: { text: 'text-warn', border: 'border-warn', bg: 'bg-warn', hex: 'var(--warn)', hoverBg: 'group-hover:bg-warn group-focus-visible:bg-warn' },
  error: { text: 'text-error', border: 'border-error', bg: 'bg-error', hex: 'var(--error)', hoverBg: 'group-hover:bg-error group-focus-visible:bg-error' },
  'win-light': {
    text: 'text-win-light',
    border: 'border-win-light',
    bg: 'bg-win-light',
    hex: 'var(--win-light)',
    hoverBg: 'group-hover:bg-win-light group-focus-visible:bg-win-light',
  },
}


/** 그 시절 반짝이 GIF 같은 NEW! / ★다음★ 배지 (다음 = 추천 동선의 다음 목적지) */
export function NewBadge({ recommended, className }: { recommended?: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'blink inline-block -rotate-6 border-2 px-1 font-pixel text-sm leading-tight shadow-[2px_2px_0_#000]',
        recommended ? 'border-black bg-warn text-black' : 'border-black bg-error text-white',
        className,
      )}
    >
      {recommended ? '★다음★' : 'NEW!'}
    </span>
  )
}

const HEIGHTS: Record<BuildingShape, string> = {
  house: 'h-36 big:h-44',
  tower: 'h-56 big:h-72',
  shop: 'h-32 big:h-40',
  arcade: 'h-44 big:h-52',
  store: 'h-36 big:h-44',
  tv: 'h-48 big:h-60',
  antenna: 'h-60 big:h-80',
}

const SIGNS: Record<BuildingShape, string> = {
  house: 'HOME',
  tower: 'CHAT',
  shop: 'BLOG',
  arcade: 'GAME',
  store: 'MP3',
  tv: 'UCC',
  antenna: 'BBS',
}

function Windows({ rows, cols, accent, seed }: { rows: number; cols: number; accent: string; seed: number }) {
  return (
    <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {Array.from({ length: rows * cols }, (_, index) => {
        const lit = (index * 7 + seed * 3) % 5 < 2
        return (
          <span
            key={index}
            className={cn('block aspect-square', lit && (index + seed) % 4 === 0 && 'window-flicker')}
            style={{
              background: lit ? accent : '#1a201c',
              opacity: lit ? 0.8 : 1,
              boxShadow: lit ? `0 0 6px color-mix(in oklab, ${accent} 60%, transparent)` : undefined,
              animationDelay: `${(index * 1.3 + seed) % 7}s`,
            }}
          />
        )
      })}
    </div>
  )
}

export function Building({ place, discovered, recommended, progress }: { place: Place; discovered: boolean; recommended?: boolean; progress?: string }) {
  const accent = ACCENTS[place.accent]
  const { shape } = place
  const seed = place.id.length

  return (
    <div className={cn('relative flex w-full flex-col items-center justify-end', HEIGHTS[shape])}>
      {/* rooftop ornaments */}
      {shape === 'house' && (
        <div
          className={cn('h-10 w-[92%] big:h-12', accent.bg)}
          style={{ clipPath: 'polygon(50% 0, 100% 100%, 0 100%)', opacity: 0.85 }}
        />
      )}
      {shape === 'tower' && (
        <div className="flex flex-col items-center">
          <span className={cn('blink block h-2 w-2', accent.bg)} />
          <span className="block h-8 w-0.5 bg-foreground/50" />
          <span className={cn('mb-1 border-2 bg-black px-1.5 font-pixel text-sm leading-tight', accent.border, accent.text)}>
            ㅎㅇ?
          </span>
        </div>
      )}
      {shape === 'tv' && (
        <div className="relative h-8 w-16">
          <span className="absolute bottom-0 left-1/2 h-8 w-0.5 origin-bottom -rotate-[30deg] bg-foreground/50" />
          <span className="absolute bottom-0 left-1/2 h-8 w-0.5 origin-bottom rotate-[30deg] bg-foreground/50" />
        </div>
      )}
      {shape === 'antenna' && (
        <div className="flex w-full flex-1 flex-col items-center">
          <span className={cn('blink block h-2 w-2', accent.bg)} />
          <div
            className="w-1/2 flex-1 border-x-2 border-foreground/40"
            style={{
              clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)',
              background:
                'repeating-linear-gradient(45deg, transparent 0 8px, rgba(207,233,214,.35) 8px 10px), repeating-linear-gradient(-45deg, transparent 0 8px, rgba(207,233,214,.35) 8px 10px)',
            }}
          />
        </div>
      )}
      {shape === 'arcade' && (
        <div className={cn('w-[96%] border-2 border-dashed bg-black py-0.5 text-center font-pixel text-sm blink', accent.border, accent.text)}>
          ★ INSERT COIN ★
        </div>
      )}
      {shape === 'shop' && (
        <div
          className="h-6 w-[100%]"
          style={{ background: `repeating-linear-gradient(90deg, ${accent.hex} 0 12px, #0d100e 12px 24px)`, opacity: 0.85 }}
        />
      )}

      {/* body */}
      <div
        className={cn(
          'relative flex w-[86%] flex-col items-center gap-2 border-2 bg-[#0d100e] p-2',
          accent.border,
          shape === 'tower' && 'w-[56%] flex-1',
          shape === 'antenna' && 'h-14 w-[70%] flex-none',
          shape === 'house' && 'flex-1',
          shape === 'shop' && 'w-[100%] flex-1',
          shape === 'arcade' && 'w-[96%] flex-1',
          shape === 'store' && 'flex-1',
          shape === 'tv' && 'w-[96%] flex-1',
        )}
      >
        <span className={cn('font-pixel text-lg leading-none tracking-widest', accent.text)}>{SIGNS[shape]}</span>

        {shape === 'tv' && <div className="noise h-14 w-[86%] border-2 border-foreground/40 bg-[#1a201c] big:h-20" />}
        {shape === 'store' && (
          <div
            className="aspect-square w-14 rounded-full border-2 border-foreground/30 big:w-16"
            style={{ background: `radial-gradient(circle, ${accent.hex} 0 18%, #0d100e 19% 30%, #222 31% 100%)` }}
          />
        )}
        {shape === 'arcade' && <div className="h-12 w-[70%] border-2 border-foreground/40 bg-error/20 big:h-16" />}

        {(shape === 'tower' || shape === 'house' || shape === 'shop') && (
          <div className="w-[80%]">
            <Windows rows={shape === 'tower' ? 6 : 2} cols={shape === 'tower' ? 2 : 3} accent={accent.hex} seed={seed} />
          </div>
        )}

        <span className="mt-auto block h-6 w-5 border-2 border-b-0 border-foreground/40 bg-black big:h-8 big:w-6" />

        {recommended ? (
          <NewBadge recommended className="absolute -right-3 -top-3" />
        ) : discovered ? (
          <span className="absolute -right-2 -top-2 border border-phosphor bg-black px-1 font-pixel text-xs text-phosphor">
            ✓ {progress ?? 'VISITED'}
          </span>
        ) : (
          <NewBadge className="absolute -right-3 -top-3" />
        )}
      </div>
    </div>
  )
}
