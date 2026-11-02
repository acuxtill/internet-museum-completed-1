'use client'

import { useEffect } from 'react'
import { usePersistentStore } from '@/lib/persistent-store'
import { settingsStore } from '@/lib/stores'

export function FxSync() {
  const [settings] = usePersistentStore(settingsStore)
  useEffect(() => {
    document.documentElement.dataset.fx = settings.fx ? 'on' : 'off'
  }, [settings.fx])
  return null
}
