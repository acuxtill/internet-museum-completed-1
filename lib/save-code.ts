import { ARCHIVE_ITEMS } from './data/archive'
import { PERIODS } from './data/routes'
import type { MemoryPeriod } from './stores'

/**
 * 옛날 게임의 "비밀번호 이어하기". 서버 없이 진행 상황을 12글자 코드에 담는다.
 *   버전 2비트 + 기록 31비트(ARCHIVE_ITEMS 순서) + 인터넷 시대 3비트 + 엔딩 1비트 + 픽셀 캐릭터 12비트
 *   + 검사값 10비트 + 남는 1비트 = 60비트 = 5비트 글자 12개 (XXXX-XXXX-XXXX)
 * ARCHIVE_ITEMS·PERIODS 순서가 곧 코드의 뜻이니, 기록을 추가할 때는 맨 뒤에만 붙일 것.
 */

export type SaveData = { ids: string[]; period: MemoryPeriod | null; endingSeen: boolean; avatar: number }

// 헷갈리는 I, L, O, U를 뺀 글자들 (Crockford Base32)
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'
const VERSION = 1
const RECORD_BITS = 31
const DATA_BITS = 2 + RECORD_BITS + 3 + 1 + 12
const CHECK_BITS = 10

function pushBits(bits: number[], value: number, width: number) {
  for (let i = width - 1; i >= 0; i--) bits.push((value >> i) & 1)
}

function readBits(bits: number[], from: number, width: number) {
  let value = 0
  for (let i = 0; i < width; i++) value = value * 2 + bits[from + i]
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
  for (let i = 0; i < bits.length; i += 5) h = (h * 31 + readBits(bits.concat(0, 0, 0, 0), i, 5) + 7) % 1021
  return h
}

export function encodeSave({ ids, period, endingSeen, avatar }: SaveData) {
  const bits: number[] = []
  pushBits(bits, VERSION, 2)
  ARCHIVE_ITEMS.slice(0, RECORD_BITS).forEach((item) => bits.push(ids.includes(item.id) ? 1 : 0))
  pushBits(bits, period ? PERIODS.findIndex((p) => p.id === period) + 1 : 0, 3)
  bits.push(endingSeen ? 1 : 0)
  pushBits(bits, avatar & 4095, 12)
  const data = scramble(bits)
  pushBits(data, checksum(data), CHECK_BITS)
  data.push(0)
  const chars = Array.from({ length: data.length / 5 }, (_, i) => ALPHABET[readBits(data, i * 5, 5)]).join('')
  return chars.match(/.{4}/g)!.join('-')
}

/** 잘못된 코드면 null */
export function decodeSave(code: string): SaveData | null {
  const clean = code
    .toUpperCase()
    .replace(/[\s-]/g, '')
    .replace(/O/g, '0')
    .replace(/[IL]/g, '1')
  if (clean.length !== 12 || [...clean].some((ch) => !ALPHABET.includes(ch))) return null
  const all: number[] = []
  for (const ch of clean) pushBits(all, ALPHABET.indexOf(ch), 5)
  const data = all.slice(0, DATA_BITS)
  if (readBits(all, DATA_BITS, CHECK_BITS) !== checksum(data)) return null
  const bits = scramble(data)
  if (readBits(bits, 0, 2) !== VERSION) return null
  const ids = ARCHIVE_ITEMS.slice(0, RECORD_BITS)
    .filter((_, i) => bits[2 + i] === 1)
    .map((item) => item.id)
  const periodIndex = readBits(bits, 2 + RECORD_BITS, 3)
  const period = periodIndex ? (PERIODS[periodIndex - 1]?.id ?? null) : null
  const endingSeen = bits[2 + RECORD_BITS + 3] === 1
  const avatar = readBits(bits, 2 + RECORD_BITS + 4, 12)
  return { ids, period, endingSeen, avatar }
}
