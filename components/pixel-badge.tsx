import { spritePixels, type Rank } from '@/lib/data/ranks'
import { cn } from '@/lib/utils'

/** 12x12 픽셀아트 레벨 배지. locked면 어두운 실루엣으로 그린다. */
export function PixelBadge({ rank, locked, className, title }: { rank: Rank; locked?: boolean; className?: string; title?: string }) {
  const size = rank.sprite.length
  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={title ?? (locked ? `${rank.level} 배지 (잠김)` : `${rank.level} ${rank.item} 배지`)}
      className={cn('block', className)}
    >
      {spritePixels(rank.sprite, locked).map((pixel) => (
        <rect key={`${pixel.x}-${pixel.y}`} x={pixel.x} y={pixel.y} width={1.02} height={1.02} fill={pixel.color} />
      ))}
    </svg>
  )
}
