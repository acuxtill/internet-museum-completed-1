import { useCallback, useSyncExternalStore } from 'react'
import { useRouter } from 'next/navigation'
import { settingsStore } from './stores'

let active = false
const listeners = new Set<() => void>()
const setActive = (next: boolean) => {
  active = next
  listeners.forEach((listener) => listener())
}

export function useGlitchActive() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    () => active,
    () => false,
  )
}

function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || !settingsStore.get().fx
}

/** Navigate with a short CRT glitch burst instead of a plain fade. */
export function useGlitchNavigate() {
  const router = useRouter()
  return useCallback(
    (href: string, duration = 520) => {
      if (prefersReducedMotion()) {
        router.push(href)
        return
      }
      setActive(true)
      window.setTimeout(() => {
        router.push(href)
        window.setTimeout(() => setActive(false), 180)
      }, duration)
    },
    [router],
  )
}
