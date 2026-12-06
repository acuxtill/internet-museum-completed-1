import type { MemoryPeriod } from '../stores'
import { ARCHIVE_ITEMS, type ArchiveItem } from './archive'
import { PLACES, type Place } from './places'

/**
 * 세대별 추천 동선. "언제 인터넷을 시작했나요?"의 답에 따라
 * 마을의 7개 장소를 어떤 순서로 돌면 좋은지 정한다.
 */
export const PERIODS: { id: MemoryPeriod; label: string; text: string; route: Place['id'][] }[] = [
  {
    id: '2000-2005',
    label: '2000 — 2005',
    text: '전화선 모뎀, PC통신, 채팅방에서 시작해 개인 홈페이지로 이어지는 동선입니다.',
    route: ['pc', 'chat', 'homepage', 'games', 'music', 'blog', 'ucc'],
  },
  {
    id: '2006-2010',
    label: '2006 — 2010',
    text: '미니홈피, UCC, 플래시 게임과 블로그를 중심으로 안내합니다.',
    route: ['homepage', 'ucc', 'games', 'blog', 'music', 'chat', 'pc'],
  },
  {
    id: '2011-2015',
    label: '2011 — 2015',
    text: '블로그와 동영상에서 출발해, 그보다 앞선 시절로 거슬러 올라갑니다.',
    route: ['blog', 'ucc', 'music', 'homepage', 'games', 'chat', 'pc'],
  },
  {
    id: 'unknown',
    label: '기억나지 않는다',
    text: '가장 많은 사람이 들렀던 미니홈피부터 차례로 둘러봅니다.',
    route: ['homepage', 'chat', 'blog', 'games', 'music', 'ucc', 'pc'],
  },
]

const DEFAULT_ROUTE = PERIODS[PERIODS.length - 1].route

export function routeFor(period: MemoryPeriod | null): Place[] {
  const ids = PERIODS.find((p) => p.id === period)?.route ?? DEFAULT_ROUTE
  return ids.map((id) => PLACES.find((place) => place.id === id)).filter((place): place is Place => Boolean(place))
}

/** 각 장소에서 모을 수 있는 기록 */
export function recordsAt(place: Place): ArchiveItem[] {
  return ARCHIVE_ITEMS.filter((item) => item.route === place.href)
}

/** 추천 동선을 따라가며 아직 못 찾은 첫 기록을 고른다 */
export function nextHint(period: MemoryPeriod | null, found: string[]): { item: ArchiveItem; place: Place | null } | null {
  for (const place of routeFor(period)) {
    const item = recordsAt(place).find((record) => !found.includes(record.id))
    if (item) return { item, place }
  }
  const rest = ARCHIVE_ITEMS.find((record) => !found.includes(record.id))
  return rest ? { item: rest, place: null } : null
}
