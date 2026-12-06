import { avatarPixels } from '@/lib/avatar'
import { RANKS } from '@/lib/data/ranks'
import { cn } from '@/lib/utils'
import { PixelBadge } from './pixel-badge'

/** 12x12 픽셀 캐릭터 (배경 칸 포함) */
export function PixelAvatar({ value, className, title }: { value: number; className?: string; title?: string }) {
  const { bg, pixels } = avatarPixels(value)
  return (
    <svg viewBox="0 0 12 12" shapeRendering="crispEdges" role="img" aria-label={title ?? '픽셀 캐릭터'} className={cn('block', className)}>
      <rect width={12} height={12} fill={bg} />
      {pixels.map((p) => (
        <rect key={`${p.x}-${p.y}`} x={p.x} y={p.y} width={1.02} height={1.02} fill={p.color} />
      ))}
    </svg>
  )
}

/** 방명록 등에 남은 레벨 번호(RANKS 순번 + 1)로 작은 배지. 0이나 이상한 값이면 아무것도 안 그린다 */
export function LevelBadge({ level, className }: { level?: number; className?: string }) {
  const rank = level ? RANKS[level - 1] : undefined
  if (!rank) return null
  return <PixelBadge rank={rank} className={className} title={`${rank.level} ${rank.item} 배지`} />
}

export function levelOf(count: number) {
  let level = 0
  RANKS.forEach((rank, i) => {
    if (count >= rank.min) level = i + 1
  })
  return level
}
