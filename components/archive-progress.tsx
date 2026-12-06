import { cn } from '@/lib/utils'

/**
 * █░ 블록 진행바. VT323에는 █░ 글자가 없어서 기기마다 대체 글꼴 폭이 달라 모바일에서 화면을 넘쳤다.
 * 그래서 글자 대신 칸을 CSS로 그린다: 칸 하나가 글자 하나(약 0.6em) 크기이고, 자리가 모자라면 같이 줄어든다.
 */
export function BlockBar({ filled, segments, className }: { filled: number; segments: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('flex h-[0.8em] min-w-0 flex-1 gap-[2px]', className)}
      style={{ maxWidth: `${segments * 0.6}em` }}
    >
      {Array.from({ length: segments }, (_, i) => (
        <span key={i} className={cn('min-w-0 flex-1', i < filled ? 'bg-phosphor' : 'bg-phosphor/20')} />
      ))}
    </span>
  )
}

type ArchiveProgressProps = {
  count: number
  total: number
  segments?: number
  className?: string
  compact?: boolean
}

export function ArchiveProgress({ count, total, segments = 20, className, compact }: ArchiveProgressProps) {
  const percent = total === 0 ? 0 : Math.round((count / total) * 100)
  const filled = Math.round((percent / 100) * segments)
  return (
    <div className={cn('font-pixel text-phosphor', className)}>
      <div
        role="progressbar"
        aria-label="아카이브 발견 진행률"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={count}
        aria-valuetext={`${total}개 중 ${count}개 발견`}
        className={cn('flex items-center gap-3 leading-none', compact ? 'text-xl' : 'text-3xl sm:text-4xl')}
      >
        <BlockBar filled={filled} segments={segments} className="glow" />
        <span className="shrink-0 whitespace-nowrap">{percent}%</span>
      </div>
      {!compact && (
        <p className="mt-2 text-xl tracking-widest text-foreground/80">
          {count} / {total} RECORDS FOUND
        </p>
      )}
    </div>
  )
}
