import { TOTAL_RECORDS } from './data/archive'
import { PERIODS } from './data/routes'
import { SITE_URL } from './site'
import type { MemoryPeriod } from './stores'

/**
 * 공유 링크: /share?c=17&p=2006-2010
 * 서버에 아무것도 저장하지 않고, 결과를 주소에 담아 친구에게 보낸다.
 */
export type ShareResult = { count: number; total: number; percent: number; period: MemoryPeriod | null }

export function parseShare(params: { c?: string | string[]; p?: string | string[] }): ShareResult {
  const rawCount = Number(Array.isArray(params.c) ? params.c[0] : params.c)
  const count = Number.isFinite(rawCount) ? Math.min(TOTAL_RECORDS, Math.max(0, Math.floor(rawCount))) : 0
  const rawPeriod = Array.isArray(params.p) ? params.p[0] : params.p
  const period = PERIODS.find((p) => p.id === rawPeriod)?.id ?? null
  return { count, total: TOTAL_RECORDS, percent: Math.round((count / TOTAL_RECORDS) * 100), period }
}

export function shareQuery(count: number, period: MemoryPeriod | null) {
  const query = new URLSearchParams({ c: String(count) })
  if (period) query.set('p', period)
  return query.toString()
}

export function shareUrl(count: number, period: MemoryPeriod | null) {
  return `${SITE_URL}/share?${shareQuery(count, period)}`
}

export function periodText(period: MemoryPeriod | null) {
  if (!period) return null
  return period === 'unknown' ? '기억 안 남 ㅋㅋ' : (PERIODS.find((p) => p.id === period)?.label ?? null)
}
