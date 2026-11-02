import Link from 'next/link'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'aqua' | 'warn' | 'danger' | 'ghost' | 'classic'
type Size = 'sm' | 'md' | 'lg'

const VARIANTS: Record<Variant, string> = {
  primary: 'border-phosphor text-phosphor hover:bg-phosphor hover:text-black',
  aqua: 'border-aqua text-aqua hover:bg-aqua hover:text-black',
  warn: 'border-warn text-warn hover:bg-warn hover:text-black',
  danger: 'border-error text-error hover:bg-error hover:text-black',
  ghost: 'border-foreground/30 text-foreground/80 hover:border-phosphor hover:text-phosphor',
  classic: 'win-bevel bg-win text-black hover:bg-[#d4d0c8] active:win-inset font-mono',
}

const SIZES: Record<Size, string> = {
  sm: 'min-h-9 px-3 text-lg',
  md: 'min-h-11 px-4 text-xl',
  lg: 'min-h-14 px-8 text-3xl',
}

type Common = { variant?: Variant; size?: Size; className?: string }

export function pixelButtonClass({ variant = 'primary', size = 'md', className }: Common = {}) {
  return cn(
    'inline-flex select-none items-center justify-center gap-2 font-pixel tracking-wider uppercase',
    variant !== 'classic' && 'border-2 bg-black/40 transition-colors disabled:opacity-40 disabled:hover:bg-transparent',
    variant === 'classic' && 'text-sm normal-case tracking-normal',
    VARIANTS[variant],
    SIZES[size],
    variant === 'classic' && size !== 'lg' && 'min-h-9 px-3 text-sm',
    className,
  )
}

export function PixelButton({ variant, size, className, type = 'button', ...props }: Common & ComponentProps<'button'>) {
  return <button type={type} className={pixelButtonClass({ variant, size, className })} {...props} />
}

export function PixelLink({ variant, size, className, ...props }: Common & ComponentProps<typeof Link>) {
  return <Link className={pixelButtonClass({ variant, size, className })} {...props} />
}
