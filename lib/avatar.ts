/**
 * 방명록·아카이브에 쓰는 12x12 픽셀 캐릭터.
 * 여섯 가지 선택지(각 0~3)를 2비트씩 묶어 숫자 하나(0~4095)로 저장한다.
 * 이어하기 코드와 모두의 방명록에 이 숫자 그대로 들어가므로 순서·개수를 바꾸지 말 것 (뒤에 추가만).
 */

export type AvatarPart = 'hair' | 'hairColor' | 'skin' | 'top' | 'item' | 'bg'
export type Avatar = Record<AvatarPart, number>

export const AVATAR_PARTS: { id: AvatarPart; label: string; options: string[] }[] = [
  { id: 'hair', label: '머리', options: ['짧은 머리', '긴 머리', '양갈래', '삐죽 머리'] },
  { id: 'hairColor', label: '머리 색', options: ['#2b2622', '#7a4a2a', '#ffd23f', '#ff9fc4'] },
  { id: 'skin', label: '피부', options: ['#ffe0bd', '#f5c193', '#d39a6a', '#9a6440'] },
  { id: 'top', label: '옷', options: ['#4a7bff', '#ff4d6d', '#3dff7f', '#f4f1e8'] },
  { id: 'item', label: '소품', options: ['없음', '선글라스', '리본', '헤드폰'] },
  { id: 'bg', label: '배경', options: ['#2a322c', '#cfe6ff', '#ffe3ef', '#fff3b8'] },
]

/** 색 이름이 아닌 선택지(머리 모양, 소품)는 버튼에 글자로 보여 준다 */
export const isColorPart = (part: AvatarPart) => part !== 'hair' && part !== 'item'

const ORDER: AvatarPart[] = ['hair', 'hairColor', 'skin', 'top', 'item', 'bg']
export const AVATAR_MAX = 4095

export function encodeAvatar(avatar: Avatar) {
  return ORDER.reduce((value, part, i) => value | ((avatar[part] & 3) << (i * 2)), 0)
}

export function decodeAvatar(value: number): Avatar {
  const safe = Number.isInteger(value) && value >= 0 && value <= AVATAR_MAX ? value : 0
  return Object.fromEntries(ORDER.map((part, i) => [part, (safe >> (i * 2)) & 3])) as Avatar
}

export function randomAvatar() {
  return Math.floor(Math.random() * (AVATAR_MAX + 1))
}

/** 이름으로 늘 같은 캐릭터 (예전 방명록 손님들) */
export function avatarFromName(name: string) {
  let h = 7
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 100003
  return h % (AVATAR_MAX + 1)
}

/* 12x12 레이어. '.' 투명 / k 외곽선 / s 피부 / h 머리 / t 옷 / p 볼 / r 리본 / g 헤드폰 */
const BASE = [
  '............',
  '............',
  '...kkkkkk...',
  '..kssssssk..',
  '..kssssssk..',
  '..kskssksk..',
  '..kpsssspk..',
  '..ksskkssk..',
  '...kkkkkk...',
  '..kttttttk..',
  '.kttttttttk.',
  '.kttttttttk.',
]

const HAIR = [
  // 짧은 머리
  ['............', '...kkkkkk...', '..khhhhhhk..', '..khhhhhhk..', '..kh....hk..'],
  // 긴 머리
  [
    '............',
    '...kkkkkk...',
    '..khhhhhhk..',
    '.khhhhhhhhk.',
    '.khh....hhk.',
    '.kh......hk.',
    '.kh......hk.',
    '.kh......hk.',
    '.kh......hk.',
    '.kh......hk.',
  ],
  // 양갈래
  ['............', '...kkkkkk...', '..khhhhhhk..', '..khhhhhhk..', 'khk......khk', 'khk......khk', '.k........k.'],
  // 삐죽 머리
  ['...k.kk.k...', '..khkhhkhk..', '..khhhhhhk..', '..khhhhhhk..'],
]

const ITEM = [
  [],
  // 선글라스
  ['', '', '', '', '', '..kkkkkkkk..'],
  // 리본
  ['.......r.r..', '.......rrr..', '.......r.r..'],
  // 헤드폰
  ['..gggggggg..', '.g........g.', '.g........g.', '.g........g.', '.gg......gg.', '.gg......gg.', '.gg......gg.'],
]

export type Pixel = { x: number; y: number; color: string }

export function avatarPixels(value: number): { bg: string; pixels: Pixel[] } {
  const a = decodeAvatar(value)
  const option = (part: AvatarPart) => AVATAR_PARTS.find((p) => p.id === part)!.options[a[part]]
  const colors: Record<string, string> = {
    k: '#0b0f0c',
    s: option('skin'),
    h: option('hairColor'),
    t: option('top'),
    p: '#ff9fc4',
    r: '#ff4d6d',
    g: '#9aa5a0',
  }
  const grid = BASE.map((row) => row.split(''))
  for (const layer of [HAIR[a.hair], ITEM[a.item]]) {
    layer.forEach((row, y) => row.split('').forEach((ch, x) => ch !== '.' && (grid[y][x] = ch)))
  }
  const pixels: Pixel[] = []
  grid.forEach((row, y) => row.forEach((ch, x) => ch !== '.' && pixels.push({ x, y, color: colors[ch] })))
  return { bg: option('bg'), pixels }
}
