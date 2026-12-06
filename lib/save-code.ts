import { AVATAR_MAX, fromLegacyAvatar } from './avatar'
import { ARCHIVE_ITEMS } from './data/archive'
import { PERIODS } from './data/routes'
import type { MemoryPeriod } from './stores'

/**
 * 옛날 게임의 "비밀번호 이어하기". 서버 없이 진행 상황을 코드 한 줄에 담는다.
 *   v2 (지금, 15글자 XXXXX-XXXXX-XXXXX):
 *     버전 2비트 + 기록 31비트(ARCHIVE_ITEMS 순서) + 인터넷 시대 3비트 + 엔딩 1비트 + 픽셀 캐릭터 25비트 + 검사값 10비트 (+ 남는 3비트)
 *   v1 (예전, 12글자 XXXX-XXXX-XXXX): 캐릭터가 12비트였다. 넣으면 지금 캐릭터 숫자로 바꿔 읽는다.
 * ARCHIVE_ITEMS·PERIODS 순서가 곧 코드의 뜻이니, 기록을 추가할 때는 맨 뒤에만 붙일 것.
 */

export type SaveData = { ids: string[]; period: MemoryPeriod | null; endingSeen: boolean; avatar: number }

// 헷갈리는 I, L, O, U를 뺀 글자들 (Crockford Base32)
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'
const RECORD_BITS = 31
const CHECK_BITS = 10
const FORMATS = {
  1: { avatarBits: 12, chars: 12, group: 4 },
  2: { avatarBits: 25, chars: 15, group: 5 },
} as const
const CURRENT = 2

const dataBits = (version: 1 | 2) => 2 + RECORD_BITS + 3 + 1 + FORMATS[version].avatarBits

function pushBits(bits: number[], value: number, width: number) {
  for (let i = width - 1; i >= 0; i--) bits.push(Math.floor(value / 2 ** i) % 2)
}

function readBits(bits: number[], from: number, width: number) {
  let value = 0
  for (let i = 0; i < width; i++) value = value * 2 + (bits[from + i] ?? 0)
  return value
}

/** 비트를 고정된 무늬로 섞어서 0000-0000 같은 밋밋한 코드가 안 나오게 한다 */
function scramble(bits: number[]) {
  let seed = 0x5eed
  return bits.map((bit) => {
    seed = (seed * 1103 + 12345) % 65521
    return bit ^ (seed & 1)
  })
}

function checksum(bits: number[]) {
  let h = 17
  for (let i = 0; i < bits.length; i += 5) h = (h * 31 + readBits(bits, i, 5) + 7) % 1021
  return h
}

export function encodeSave({ ids, period, endingSeen, avatar }: SaveData) {
  const { avatarBits, chars, group } = FORMATS[CURRENT]
  const bits: number[] = []
  pushBits(bits, CURRENT, 2)
  ARCHIVE_ITEMS.slice(0, RECORD_BITS).forEach((item) => bits.push(ids.includes(item.id) ? 1 : 0))
  pushBits(bits, period ? PERIODS.findIndex((p) => p.id === period) + 1 : 0, 3)
  bits.push(endingSeen ? 1 : 0)
  pushBits(bits, Math.min(Math.max(0, avatar), AVATAR_MAX), avatarBits)
  const data = scramble(bits)
  pushBits(data, checksum(data), CHECK_BITS)
  while (data.length < chars * 5) data.push(0)
  const text = Array.from({ length: chars }, (_, i) => ALPHABET[readBits(data, i * 5, 5)]).join('')
  return text.match(new RegExp(`.{${group}}`, 'g'))!.join('-')
}

/** 잘못된 코드면 null */
export function decodeSave(code: string): SaveData | null {
  const clean = code
    .toUpperCase()
    .replace(/[\s-]/g, '')
    .replace(/O/g, '0')
    .replace(/[IL]/g, '1')
  const version = clean.length === FORMATS[2].chars ? 2 : clean.length === FORMATS[1].chars ? 1 : 0
  if (!version || [...clean].some((ch) => !ALPHABET.includes(ch))) return null
  const all: number[] = []
  for (const ch of clean) pushBits(all, ALPHABET.indexOf(ch), 5)
  const size = dataBits(version)
  const data = all.slice(0, size)
  if (readBits(all, size, CHECK_BITS) !== checksum(data)) return null
  const bits = scramble(data)
  if (readBits(bits, 0, 2) !== version) return null
  const ids = ARCHIVE_ITEMS.slice(0, RECORD_BITS)
    .filter((_, i) => bits[2 + i] === 1)
    .map((item) => item.id)
  const periodIndex = readBits(bits, 2 + RECORD_BITS, 3)
  const period = periodIndex ? (PERIODS[periodIndex - 1]?.id ?? null) : null
  const endingSeen = bits[2 + RECORD_BITS + 3] === 1
  const rawAvatar = readBits(bits, 2 + RECORD_BITS + 4, FORMATS[version].avatarBits)
  const avatar = version === 1 ? fromLegacyAvatar(rawAvatar) : Math.min(rawAvatar, AVATAR_MAX)
  return { ids, period, endingSeen, avatar }
}
