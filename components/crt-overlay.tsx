'use client'

import { usePathname } from 'next/navigation'

export function CRTOverlay() {
  const pathname = usePathname()
  if (pathname === '/2026') return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <div className="crt-scanlines absolute inset-0" />
      <div className="crt-vignette absolute inset-0" />
      <div className="crt-layer crt-flicker absolute inset-0" />
      <div className="crt-layer crt-sweep absolute inset-x-0 top-0" />
    </div>
  )
}
