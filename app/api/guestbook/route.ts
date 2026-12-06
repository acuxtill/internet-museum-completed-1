import { createHash, createHmac, randomBytes } from 'node:crypto'
import { AVATAR_MAX } from '@/lib/avatar'
import { RANKS } from '@/lib/data/ranks'

/**
 * 모두의 방명록 (마을 화면의 [✎ 방명록]. 미니홈피 방명록과는 별개).
 * 저장소: Upstash Redis REST API. Vercel에서 Upstash(Redis)를 연결하면 생기는
 * KV_REST_API_URL / KV_REST_API_TOKEN (또는 UPSTASH_REDIS_REST_URL / _TOKEN) 환경 변수를 쓴다.
 * 환경 변수가 없으면 { enabled: false }를 돌려주고, 화면은 예전처럼 내 브라우저에만 저장한다.
 */

const REDIS_URL = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN
const ADMIN_KEY = process.env.GUESTBOOK_ADMIN_KEY

const LIST = 'gb:v1'
const KEEP = 200
const SHOW = 60
const COOLDOWN_SECONDS = 20

type Stored = { id: string; name: string; message: string; createdAt: string; avatar: number; level: number; key: string }

async function redis(commands: (string | number)[][]): Promise<unknown[]> {
  const res = await fetch(`${REDIS_URL}/pipeline`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(commands),
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`redis ${res.status}`)
  const out = (await res.json()) as { result?: unknown; error?: string }[]
  return out.map((item) => {
    if (item.error) throw new Error(item.error)
    return item.result
  })
}

const sha = (value: string) => createHash('sha256').update(value).digest('hex')
/** IP처럼 경우의 수가 적은 값은 그냥 해시하면 거꾸로 맞혀 볼 수 있어서, 서버만 아는 비밀 값을 섞는다 */
const secretHash = (value: string) => createHmac('sha256', `${REDIS_TOKEN}:guestbook`).update(value).digest('hex')

function parse(raw: unknown): Stored | null {
  try {
    return JSON.parse(String(raw)) as Stored
  } catch {
    return null
  }
}

const publicEntry = ({ key: _key, ...entry }: Stored) => entry

function json(body: unknown, status = 200, cache = 'no-store') {
  return Response.json(body, { status, headers: { 'Cache-Control': cache } })
}

/** 글자 정리: 제어 문자 제거, 빈 줄 너무 많은 것 줄이기 */
function clean(value: unknown, max: number) {
  return String(value ?? '')
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f​-‏‪-‮]/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, max)
}

// 가볍게 걸러 내는 말들 (공백·기호를 뺀 뒤 비교)
const BLOCKED = ['시발', '씨발', '씨바', 'ㅅㅂ', 'ㅆㅂ', '병신', 'ㅄ', 'ㅂㅅ', '좆', '개새', '미친놈', '미친년', '느금', '니애미', '애미', '섹스', 'fuck', 'shit', 'sex']
const LINK = /(https?:|www\.|\.(com|net|kr|io|me|xyz|ly)\b|t\.me|카톡\s*아이디|오픈\s*채팅)/i

// 전화번호(010-1234-5678, 01012345678 등)와 이메일
const CONTACT = /(01[016789][\s.-]?\d{3,4}[\s.-]?\d{4}|[\w.+-]+@[\w-]+\.[\w.]+)/

function rejectReason(name: string, message: string) {
  const squashed = `${name}${message}`.toLowerCase().replace(/[\s.,!?~^*_\-+=/\\|'"`:;()[\]{}<>@#$%&0-9]/g, '')
  if (BLOCKED.some((word) => squashed.includes(word))) return '고운 말을 써 주세요 ^^;'
  if (LINK.test(`${name} ${message}`) || CONTACT.test(`${name} ${message}`)) return '주소나 연락처는 남길 수 없어요.'
  return ''
}

export async function GET() {
  if (!REDIS_URL || !REDIS_TOKEN) return json({ enabled: false, entries: [] })
  try {
    const [list] = await redis([['LRANGE', LIST, 0, SHOW - 1]])
    const entries = (list as unknown[]).map(parse).filter((e): e is Stored => !!e).map(publicEntry)
    // 잠깐씩만 캐시: 방문자가 몰려도 저장소를 덜 두드린다 (내 글은 화면이 바로 붙여 보여 준다)
    return json({ enabled: true, entries }, 200, 'public, s-maxage=10, stale-while-revalidate=30')
  } catch {
    return json({ enabled: true, entries: [], error: '방명록을 불러오지 못했어요.' }, 502)
  }
}

export async function POST(request: Request) {
  if (!REDIS_URL || !REDIS_TOKEN) return json({ error: '지금은 모두의 방명록을 쓸 수 없어요.' }, 503)
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  if (!body) return json({ error: '잘못된 요청이에요.' }, 400)

  const name = clean(body.name, 16).replace(/\n/g, ' ')
  const message = clean(body.message, 200)
  const token = String(body.token ?? '')
  const avatar = Number(body.avatar)
  const level = Number(body.level)
  if (!name || !message) return json({ error: '이름과 내용을 모두 입력해 주세요 ^^;' }, 400)
  if (!/^[a-zA-Z0-9-]{16,64}$/.test(token)) return json({ error: '잘못된 요청이에요.' }, 400)
  const reason = rejectReason(name, message)
  if (reason) return json({ error: reason }, 400)

  // 같은 사람이 연달아 도배하지 못하게 (IP는 비밀 값을 섞은 해시로만, 20초 뒤 사라짐. IP 자체는 저장 안 함)
  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown'
  const entry: Stored = {
    id: `${Date.now().toString(36)}-${randomBytes(4).toString('hex')}`,
    name,
    message,
    createdAt: new Date().toISOString(),
    avatar: Number.isInteger(avatar) && avatar >= 0 && avatar <= AVATAR_MAX ? avatar : 0,
    level: Number.isInteger(level) && level >= 0 && level <= RANKS.length ? level : 0,
    key: sha(token),
  }
  try {
    const [ok] = await redis([['SET', `gb:cool:${secretHash(ip).slice(0, 24)}`, 1, 'NX', 'EX', COOLDOWN_SECONDS]])
    if (ok !== 'OK') return json({ error: '조금 있다가 다시 남겨 주세요. (20초)' }, 429)
    await redis([
      ['LPUSH', LIST, JSON.stringify(entry)],
      ['LTRIM', LIST, 0, KEEP - 1],
    ])
    return json({ entry: publicEntry(entry) }, 201)
  } catch {
    return json({ error: '방명록 서버가 잠깐 쉬고 있어요. 나중에 다시 남겨 주세요.' }, 502)
  }
}

/** 내가 쓴 글 지우기 (글을 쓸 때 쓴 열쇠가 맞아야 함). 운영자는 GUESTBOOK_ADMIN_KEY로 아무 글이나 지울 수 있다 */
export async function DELETE(request: Request) {
  if (!REDIS_URL || !REDIS_TOKEN) return json({ error: '지금은 지울 수 없어요.' }, 503)
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  const id = String(body?.id ?? '')
  const token = String(body?.token ?? '')
  const admin = !!ADMIN_KEY && request.headers.get('x-admin-key') === ADMIN_KEY
  if (!id || (!admin && !token)) return json({ error: '잘못된 요청이에요.' }, 400)
  try {
    const [list] = await redis([['LRANGE', LIST, 0, KEEP - 1]])
    const raw = (list as unknown[]).find((item) => {
      const entry = parse(item)
      return entry?.id === id && (admin || entry.key === sha(token))
    })
    if (!raw) return json({ error: '지울 수 있는 글이 아니에요.' }, 404)
    await redis([['LREM', LIST, 1, String(raw)]])
    return json({ ok: true })
  } catch {
    return json({ error: '지금은 지울 수 없어요. 나중에 다시 해 주세요.' }, 502)
  }
}
