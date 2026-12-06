import { ENDING_THRESHOLD, TOTAL_RECORDS } from './archive'

/**
 * 기록을 모은 만큼 받는 등급 배지. 그 시절 커뮤니티 등급 이름을 빌렸다.
 * min: 이 등급이 되는 기록 수
 */
export type Rank = { min: number; level: string; name: string; desc: string }

export const RANKS: Rank[] = [
  { min: 1, level: 'Lv.1', name: '새내기 네티즌', desc: '첫 기록 발견. 인터넷에 첫발을 디뎠다.' },
  { min: 5, level: 'Lv.2', name: '눈팅족', desc: '말은 안 해도 다 보고 있었다.' },
  { min: 10, level: 'Lv.3', name: '죽돌이', desc: '접속하면 늘 거기 있던 사람.' },
  { min: ENDING_THRESHOLD, level: 'Lv.4', name: '고수', desc: '마지막 신호를 잡았다.' },
  { min: 22, level: 'Lv.5', name: '지존', desc: '모르는 게 없는 동네 인터넷 지존.' },
  { min: TOTAL_RECORDS, level: 'Lv.MAX', name: '인터넷 화석', desc: '모든 기록을 발굴했다. 당신이 곧 박물관.' },
]

/** 지금 등급 (기록이 하나도 없으면 null) */
export function rankFor(count: number): Rank | null {
  return [...RANKS].reverse().find((rank) => count >= rank.min) ?? null
}

/** 다음 등급 (이미 최고면 null) */
export function nextRank(count: number): Rank | null {
  return RANKS.find((rank) => count < rank.min) ?? null
}

/** 정확히 이 기록 수에서 새로 오른 등급 */
export function rankUpAt(count: number): Rank | null {
  return RANKS.find((rank) => rank.min === count) ?? null
}
