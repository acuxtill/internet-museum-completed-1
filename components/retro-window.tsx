import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type RetroWindowProps = {
  title: string
  children: ReactNode
  variant?: 'classic' | 'terminal'
  className?: string
  bodyClassName?: string
  actions?: ReactNode
  icon?: ReactNode
}

/** Windows 98–style window (classic) or phosphor terminal window. */
export function RetroWindow({ title, children, variant = 'classic', className, bodyClassName, actions, icon }: RetroWindowProps) {
  if (variant === 'terminal') {
    return (
      <section className={cn('border-2 border-phosphor/70 bg-crt', className)} aria-label={title}>
        <header className="flex items-center justify-between gap-2 border-b-2 border-phosphor/70 bg-phosphor/10 px-3 py-1 font-pixel text-lg text-phosphor">
          <h2 className="flex items-center gap-2 truncate tracking-widest">
            {icon}
            {title}
          </h2>
          <div className="flex items-center gap-1">{actions}</div>
        </header>
        <div className={cn('p-4', bodyClassName)}>{children}</div>
      </section>
    )
  }

  return (
    <section className={cn('win-bevel bg-win p-[3px] text-black', className)} aria-label={title}>
      <header className="flex items-center justify-between gap-2 bg-gradient-to-r from-win-blue to-[#3a6ea5] px-2 py-1 text-white">
        <h2 className="flex min-w-0 items-center gap-1.5 truncate text-sm font-bold">
          {icon}
          <span className="truncate">{title}</span>
        </h2>
        <div className="flex shrink-0 items-center gap-1" aria-hidden={actions ? undefined : true}>
          {actions ?? (
            <>
              <span className="win-bevel grid h-4 w-4 place-items-center bg-win text-[10px] leading-none text-black">_</span>
              <span className="win-bevel grid h-4 w-4 place-items-center bg-win text-[10px] leading-none text-black">□</span>
              <span className="win-bevel grid h-4 w-4 place-items-center bg-win text-[10px] leading-none text-black">×</span>
            </>
          )}
        </div>
      </header>
      <div className={cn('p-3', bodyClassName)}>{children}</div>
    </section>
  )
}
