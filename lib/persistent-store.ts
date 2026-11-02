import { useCallback, useSyncExternalStore } from 'react'

/**
 * Tiny localStorage-backed store. Every piece of persisted state goes through this
 * interface, so swapping localStorage for Supabase later only means replacing the
 * get/set implementation — components keep using `usePersistentStore`.
 */
type Listener = () => void
type Updater<T> = T | ((prev: T) => T)

export type PersistentStore<T> = {
  key: string
  get: () => T
  set: (next: Updater<T>) => void
  reset: () => void
  subscribe: (listener: Listener) => () => void
  getServerSnapshot: () => T
}

export function createPersistentStore<T>(key: string, initial: T): PersistentStore<T> {
  let value = initial
  let hydrated = false
  const listeners = new Set<Listener>()

  const hydrate = () => {
    if (hydrated || typeof window === 'undefined') return
    hydrated = true
    try {
      const raw = window.localStorage.getItem(key)
      if (raw !== null) value = JSON.parse(raw) as T
    } catch {
      value = initial
    }
  }

  const emit = () => listeners.forEach((listener) => listener())

  return {
    key,
    get: () => {
      hydrate()
      return value
    },
    set: (next) => {
      hydrate()
      value = typeof next === 'function' ? (next as (prev: T) => T)(value) : next
      try {
        window.localStorage.setItem(key, JSON.stringify(value))
      } catch {
        // storage full or disabled: keep in-memory value
      }
      emit()
    },
    reset: () => {
      value = initial
      try {
        window.localStorage.removeItem(key)
      } catch {}
      emit()
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    getServerSnapshot: () => initial,
  }
}

export function usePersistentStore<T>(store: PersistentStore<T>) {
  const value = useSyncExternalStore(store.subscribe, store.get, store.getServerSnapshot)
  const set = useCallback((next: Updater<T>) => store.set(next), [store])
  return [value, set] as const
}

export function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  )
}
const noopSubscribe = () => () => {}

export function makeId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
}
