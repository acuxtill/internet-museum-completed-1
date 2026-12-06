import { ENDING_THRESHOLD, TOTAL_RECORDS } from './archive'

/**
 * 기록을 모은 만큼 받는 레벨 배지. 칭호 대신 그 시절 컴퓨터 소품을 12x12 픽셀아트로 그린다.
 * min: 이 레벨이 되는 기록 수
 * sprite: 한 글자 = 한 픽셀 ('.' 투명, 나머지는 PIXEL_COLORS)
 */
export type Rank = { min: number; level: string; item: string; sprite: string[] }

export const PIXEL_COLORS: Record<string, string> = {
  k: '#0b0f0c', // 외곽선
  w: '#f4f1e8', // 흰색
  g: '#9aa5a0', // 회색
  b: '#4a7bff', // 파랑
  n: '#3dff7f', // 형광 초록 (화면)
  y: '#ffd23f', // 노랑
  o: '#ff9f2e', // 주황
  r: '#ff4d6d', // 빨강
  p: '#ff9fc4', // 볼터치 분홍
  c: '#3fd8d8', // 하늘색
}

export const RANKS: Rank[] = [
  {
    min: 1,
    level: 'Lv.1',
    item: '플로피 디스크',
    sprite: [
      'kkkkkkkkkkk.',
      'kbbgggggbbbk',
      'kbbgkgggbbbk',
      'kbbgkgggbbbk',
      'kbbgggggbbbk',
      'kbbbbbbbbbbk',
      'kbwwwwwwwwbk',
      'kbwkwwwwkwbk',
      'kbwpwkkwpwbk',
      'kbwwwwwwwwbk',
      'kbwwwwwwwwbk',
      'kkkkkkkkkkkk',
    ],
  },
  {
    min: 5,
    level: 'Lv.2',
    item: '볼 마우스',
    sprite: [
      '......k.....',
      '.......k....',
      '......k.....',
      '...kkkkkk...',
      '..kwwwkwwk..',
      '..kwwwkwwk..',
      '..kkkkkkkk..',
      '..kwkwwkwk..',
      '..kpwkkwpk..',
      '..kwwwwwwk..',
      '...kwwwwk...',
      '....kkkk....',
    ],
  },
  {
    min: 10,
    level: 'Lv.3',
    item: 'CRT 모니터',
    sprite: [
      'kkkkkkkkkkkk',
      'kwwwwwwwwwwk',
      'kwkkkkkkkkwk',
      'kwknnnnnnkwk',
      'kwknknnknkwk',
      'kwknnnnnnkwk',
      'kwknknnknkwk',
      'kwknnkknnkwk',
      'kwkkkkkkkkwk',
      'kwwwwwwwwrwk',
      'kkkkkkkkkkkk',
      '...kkkkkk...',
    ],
  },
  {
    min: ENDING_THRESHOLD,
    level: 'Lv.4',
    item: '안테나 신호',
    sprite: [
      '.c........c.',
      'c..c....c..c',
      'c.c..kk..c.c',
      'c.c.kyyk.c.c',
      'c..c.kk.c..c',
      '.c...kk...c.',
      '.....kk.....',
      '....kggk....',
      '....kggk....',
      '...kggggk...',
      '...kggggk...',
      '..kkkkkkkk..',
    ],
  },
  {
    min: 22,
    level: 'Lv.5',
    item: '반짝 별',
    sprite: [
      '.....kk.....',
      '....kyyk....',
      '....kyyk....',
      'kkkkkyykkkkk',
      'kyyyyyyyyyyk',
      '.kyykyykyyk.',
      '..kyyyyyyk..',
      '..kpykkypk..',
      '.kyyyyyyyyk.',
      '.kyyykkyyyk.',
      'kyyk....kyyk',
      'kkk......kkk',
    ],
  },
  {
    min: TOTAL_RECORDS,
    level: 'Lv.MAX',
    item: '인터넷 왕관',
    sprite: [
      '............',
      '.....kk.....',
      'k...kyyk...k',
      'kk..kyyk..kk',
      'kyk.kyyk.kyk',
      'kyykyyyykyyk',
      'kyyyyyyyyyyk',
      'kyyryybyyryk',
      'kyyyyyyyyyyk',
      'kkkkkkkkkkkk',
      'kooooooooook',
      'kkkkkkkkkkkk',
    ],
  },
]

/** 지금 레벨 (기록이 하나도 없으면 null) */
export function rankFor(count: number): Rank | null {
  return [...RANKS].reverse().find((rank) => count >= rank.min) ?? null
}

/** 다음 레벨 (이미 최고면 null) */
export function nextRank(count: number): Rank | null {
  return RANKS.find((rank) => count < rank.min) ?? null
}

/** 정확히 이 기록 수에서 새로 오른 레벨 */
export function rankUpAt(count: number): Rank | null {
  return RANKS.find((rank) => rank.min === count) ?? null
}

/** 스프라이트를 칠할 픽셀 목록 (locked면 실루엣만) */
export function spritePixels(sprite: string[], locked = false) {
  const pixels: { x: number; y: number; color: string }[] = []
  sprite.forEach((row, y) => {
    ;[...row].forEach((ch, x) => {
      if (ch === '.') return
      pixels.push({ x, y, color: locked ? (ch === 'k' ? '#2a312c' : '#1a201c') : (PIXEL_COLORS[ch] ?? '#000') })
    })
  })
  return pixels
}

/** 기록 수 → 레벨 번호 (RANKS 순번 + 1, 아직 배지가 없으면 0). 방명록 글에 함께 저장한다 */
export function levelOf(count: number) {
  return RANKS.filter((rank) => count >= rank.min).length
}
