import { cn } from '@/lib/utils'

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
        <span aria-hidden="true" className="glow tracking-tighter">
          {'█'.repeat(filled)}
          <span className="text-phosphor/25">{'░'.repeat(segments - filled)}</span>
        </span>
        <span>{percent}%</span>
      </div>
      {!compact && (
        <p className="mt-2 text-xl tracking-widest text-foreground/80">
          {count} / {total} RECORDS FOUND
        </p>
      )}
    </div>
  )
}
