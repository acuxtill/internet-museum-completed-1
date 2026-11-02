import { useEffect, useMemo } from 'react'
import { ARCHIVE_ITEMS, ENDING_THRESHOLD, TOTAL_RECORDS, type ArchiveItem, type ArchiveRecord } from './data/archive'
import { createPersistentStore, usePersistentStore } from './persistent-store'

export const archiveStore = createPersistentStore<string[]>('inf:archive:v1', [])

type DiscoverListener = (item: ArchiveItem, count: number) => void
const discoverListeners = new Set<DiscoverListener>()

export function discover(id: string) {
  const current = archiveStore.get()
  if (current.includes(id)) return
  const item = ARCHIVE_ITEMS.find((entry) => entry.id === id)
  if (!item) return
  archiveStore.set([...current, id])
  discoverListeners.forEach((listener) => listener(item, current.length + 1))
}

export function onDiscover(listener: DiscoverListener) {
  discoverListeners.add(listener)
  return () => {
    discoverListeners.delete(listener)
  }
}

export function useArchive() {
  const [ids] = usePersistentStore(archiveStore)
  return useMemo(() => {
    const records: ArchiveRecord[] = ARCHIVE_ITEMS.map((item) => ({ ...item, discovered: ids.includes(item.id) }))
    const count = records.filter((record) => record.discovered).length
    return {
      records,
      ids,
      count,
      total: TOTAL_RECORDS,
      percent: Math.round((count / TOTAL_RECORDS) * 100),
      endingUnlocked: count >= ENDING_THRESHOLD,
    }
  }, [ids])
}

export function useDiscoverOnMount(...ids: string[]) {
  const key = ids.join(',')
  useEffect(() => {
    key.split(',').forEach((id) => discover(id))
  }, [key])
}
