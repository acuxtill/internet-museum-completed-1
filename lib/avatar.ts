/**
 * 마을 방명록·아카이브에 쓰는 12x12 픽셀 캐릭터.
 * 아홉 가지 선택지를 숫자 하나로 묶어 저장한다 (자리마다 선택지 개수만큼의 진법).
 * 이어하기 코드와 모두의 방명록에 이 숫자 그대로 들어가므로,
 * 이미 있는 선택지의 순서를 바꾸거나 빼지 말 것. (선택지를 늘리면 숫자 뜻이 바뀌니 코드 버전도 올려야 한다)
 */

export type AvatarPart = 'hair' | 'hairColor' | 'skin' | 'eyes' | 'mouth' | 'top' | 'pattern' | 'item' | 'bg'
export type Avatar = Record<AvatarPart, number>

export const AVATAR_PARTS: { id: AvatarPart; label: string; color: boolean; options: string[] }[] = [
  { id: 'hair', label: '머리', color: false, options: ['짧은 머리', '긴 머리', '양갈래', '삐죽 머리', '단발', '똥머리', '바가지', '한 가닥'] },
  { id: 'hairColor', label: '머리 색', color: true, options: ['#2b2622', '#7a4a2a', '#ffd23f', '#ff9fc4', '#d8402f', '#3a6ea5', '#8a5cf6', '#c9c9c9'] },
  { id: 'skin', label: '피부', color: true, options: ['#ffe0bd', '#f5c193', '#d39a6a', '#9a6440', '#fff0e3', '#6b3f24'] },
  { id: 'eyes', label: '눈', color: false, options: ['동글', '웃는 눈', '윙크', '반짝', '졸림'] },
  { id: 'mouth', label: '입', color: false, options: ['기본', '활짝', '놀람', '메롱', '립스틱'] },
  { id: 'top', label: '옷 색', color: true, options: ['#4a7bff', '#ff4d6d', '#3dff7f', '#f4f1e8', '#ffd23f', '#8a5cf6', '#2b2622', '#ff9f2e'] },
  { id: 'pattern', label: '옷 무늬', color: false, options: ['민무늬', '줄무늬', '하트', '넥타이'] },
  { id: 'item', label: '소품', color: false, options: ['없음', '선글라스', '리본', '헤드폰', '뿔테 안경', '모자', '왕관', '꽃'] },
  { id: 'bg', label: '배경', color: true, options: ['#2a322c', '#cfe6ff', '#ffe3ef', '#fff3b8', '#d9f7d0', '#e8dcff', '#ffffff', '#008080'] },
]

const SIZES = AVATAR_PARTS.map((part) => part.options.length)
/** 만들 수 있는 캐릭터 수 - 1 (이어하기 코드에 25비트로 들어간다) */
export const AVATAR_MAX = SIZES.reduce((a, b) => a * b, 1) - 1

export function encodeAvatar(avatar: Avatar) {
  let value = 0
  for (let i = AVATAR_PARTS.length - 1; i >= 0; i--) {
    const index = avatar[AVATAR_PARTS[i].id]
    value = value * SIZES[i] + (Number.isInteger(index) && index >= 0 && index < SIZES[i] ? index : 0)
  }
  return value
}

export function decodeAvatar(value: number): Avatar {
  let rest = Number.isInteger(value) && value >= 0 && value <= AVATAR_MAX ? value : 0
  const avatar = {} as Avatar
  AVATAR_PARTS.forEach((part, i) => {
    avatar[part.id] = rest % SIZES[i]
    rest = Math.floor(rest / SIZES[i])
  })
  return avatar
}

/** 처음 캐릭터: 갈색 짧은 머리, 하늘색 배경 */
export const DEFAULT_AVATAR = encodeAvatar({ hair: 0, hairColor: 1, skin: 0, eyes: 0, mouth: 0, top: 0, pattern: 0, item: 0, bg: 1 })

/** 예전(선택지 4개씩, 2비트 묶음) 숫자를 지금 숫자로. 순서: 머리, 머리 색, 피부, 옷 색, 소품, 배경 */
export function fromLegacyAvatar(value: number) {
  const bits = (i: number) => (value >> (i * 2)) & 3
  return encodeAvatar({ hair: bits(0), hairColor: bits(1), skin: bits(2), eyes: 0, mouth: 0, top: bits(3), pattern: 0, item: bits(4), bg: bits(5) })
}

export function randomAvatar() {
  return Math.floor(Math.random() * (AVATAR_MAX + 1))
}

/** 이름으로 늘 같은 캐릭터 */
export function avatarFromName(name: string) {
  let h = 7
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 1000003
  return (h * 7919) % (AVATAR_MAX + 1)
}

/*
 * 12x12 레이어. '.' 투명 / k 외곽선 / s 피부 / h 머리 / t 옷 / p 분홍 / r 빨강 / g 회색
 * w 흰색 / c 하늘색 / b 파랑 / y 노랑 / m 입(팥색). 그리는 순서: 얼굴 → 머리 → 눈 → 입 → 옷 무늬 → 소품
 */
const BASE = [
  '............',
  '............',
  '...kkkkkk...',
  '..kssssssk..',
  '..kssssssk..',
  '..kssssssk..',
  '..kpsssspk..',
  '..kssssssk..',
  '...kkkkkk...',
  '..kttttttk..',
  '.kttttttttk.',
  '.kttttttttk.',
]

const HAIR = [
  // 짧은 머리
  ['............', '...kkkkkk...', '..khhhhhhk..', '..khhhhhhk..', '..kh....hk..'],
  // 긴 머리
  ['............', '...kkkkkk...', '..khhhhhhk..', '.khhhhhhhhk.', '.khh....hhk.', '.kh......hk.', '.kh......hk.', '.kh......hk.', '.kh......hk.', '.kh......hk.'],
  // 양갈래
  ['............', '...kkkkkk...', '..khhhhhhk..', '..khhhhhhk..', 'khk......khk', 'khk......khk', '.k........k.'],
  // 삐죽 머리
  ['...k.kk.k...', '..khkhhkhk..', '..khhhhhhk..', '..khhhhhhk..'],
  // 단발
  ['............', '...kkkkkk...', '..khhhhhhk..', '.khhhhhhhhk.', '.khh....hhk.', '.kh......hk.', '.kh......hk.', '.kk......kk.'],
  // 똥머리
  ['....khhk....', '...khhhhk...', '..khhhhhhk..', '..khhhhhhk..', '..kh....hk..'],
  // 바가지
  ['............', '...kkkkkk...', '..khhhhhhk..', '..khhhhhhk..', '..khhhhhhk..'],
  // 한 가닥
  ['......k.....', '.....k......'],
]

const EYES = [
  // 동글
  ['', '', '', '', '', '....k..k....'],
  // 웃는 눈
  ['', '', '', '', '....k..k....', '...k.kk.k...'],
  // 윙크
  ['', '', '', '', '', '....k.kkk...'],
  // 반짝
  ['', '', '', '', '...kw..kw...', '...kk..kk...'],
  // 졸림
  ['', '', '', '', '', '...kk..kk...'],
]

// 입은 턱 외곽선(검정) 바로 위라서 검정으로 그리면 수염처럼 붙어 보인다 → 진한 팥색(m)
const MOUTH = [
  // 기본
  ['', '', '', '', '', '', '', '.....mm.....'],
  // 활짝
  ['', '', '', '', '', '', '', '....mmmm....'],
  // 놀람
  ['', '', '', '', '', '', '.....mm.....', '.....mm.....'],
  // 메롱
  ['', '', '', '', '', '', '', '....mmmm....', '.....rr.....'],
  // 립스틱
  ['', '', '', '', '', '', '', '.....rr.....'],
]

const PATTERN = [
  [],
  // 줄무늬
  ['', '', '', '', '', '', '', '', '', '', '..wwwwwwww..'],
  // 하트
  ['', '', '', '', '', '', '', '', '', '', '....rrrr....', '.....rr.....'],
  // 넥타이
  ['', '', '', '', '', '', '', '', '', '.....rr.....', '.....rr.....', '....rrrr....'],
]

const ITEM = [
  [],
  // 선글라스
  ['', '', '', '', '', '..kkkkkkkk..'],
  // 리본
  ['.......r.r..', '.......rrr..', '.......r.r..'],
  // 헤드폰
  ['..gggggggg..', '.g........g.', '.g........g.', '.g........g.', '.gg......gg.', '.gg......gg.', '.gg......gg.'],
  // 뿔테 안경
  ['', '', '', '', '...kkkkkk...', '...kckkck...', '...kkkkkk...'],
  // 모자
  ['...kkkkkk...', '..kbbbbbbk..', '..kkkkkkkkkk'],
  // 왕관
  ['...y.yy.y...', '...yyyyyy...'],
  // 꽃
  ['........p...', '.......pyp..', '........p...'],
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
    w: '#f4f1e8',
    c: '#7fe7ff',
    b: '#3a6ea5',
    y: '#ffd23f',
    m: '#8c2d3a',
  }
  const grid = BASE.map((row) => row.split(''))
  for (const layer of [HAIR[a.hair], EYES[a.eyes], MOUTH[a.mouth], PATTERN[a.pattern], ITEM[a.item]]) {
    layer.forEach((row, y) => row.split('').forEach((ch, x) => ch !== '.' && (grid[y][x] = ch)))
  }
  const pixels: Pixel[] = []
  grid.forEach((row, y) => row.forEach((ch, x) => ch !== '.' && pixels.push({ x, y, color: colors[ch] })))
  return { bg: option('bg'), pixels }
}
