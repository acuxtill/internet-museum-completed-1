import { ImageResponse } from 'next/og'
import { RANKS, rankFor, spritePixels, type Rank } from '@/lib/data/ranks'
import { parseShare, periodText } from '@/lib/share'
import { SITE_URL } from '@/lib/site'

/**
 * 공유 링크 미리보기(OG) 이미지: 친구가 카톡·SNS에서 링크를 받으면 보이는 카드.
 * /share/og?c=17&p=2006-2010
 */

const W = 1200
const H = 630

/** 카드에 쓰인 글자만 잘라서 구글 폰트(TTF)를 받아 온다. 실패하면 기본 글꼴로 그린다. */
async function loadFont(family: string, text: string, weight?: number) {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${family}${weight ? `:wght@${weight}` : ''}&text=${encodeURIComponent(text)}`
    const css = await (await fetch(url, { cache: 'force-cache' })).text()
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1]
    if (!src) return null
    return await (await fetch(src, { cache: 'force-cache' })).arrayBuffer()
  } catch {
    return null
  }
}

function Sprite({ rank, size, locked }: { rank: Rank; size: number; locked?: boolean }) {
  const n = rank.sprite.length
  return (
    <svg width={size} height={size} viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges">
      {spritePixels(rank.sprite, locked).map((p) => (
        <rect key={`${p.x}-${p.y}`} x={p.x} y={p.y} width={1.02} height={1.02} fill={p.color} />
      ))}
    </svg>
  )
}

export async function GET(request: Request) {
  const params = Object.fromEntries(new URL(request.url).searchParams)
  const { count, total, percent, period } = parseShare(params)
  const rank = rankFor(count)
  const era = periodText(period)
  const host = SITE_URL.replace(/^https?:\/\//, '')

  const korean = `사라진 인터넷 박물관 나의 인터넷 시대 아카이브 달성 기록 나도 접속해보기 기억 안 남 ㅋ`
  const latin = `404: INTERNET NOT FOUND C:\\MY_RECORD.TXT 0123456789%/—-.Lv MAX ${host} ▶ _□×`
  const [nanum, vt] = await Promise.all([loadFont('Nanum+Gothic+Coding', korean + latin, 700), loadFont('VT323', latin)])
  const fonts = [
    ...(vt ? [{ name: 'VT323', data: vt, weight: 400 as const, style: 'normal' as const }] : []),
    ...(nanum ? [{ name: 'Nanum', data: nanum, weight: 700 as const, style: 'normal' as const }] : []),
  ]
  const pixel = 'VT323, Nanum'
  const blocks = 20
  const filled = Math.round((percent / 100) * blocks)

  return new ImageResponse(
    (
      <div style={{ width: W, height: H, display: 'flex', background: '#060706', padding: 36, fontFamily: 'Nanum' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', border: '4px solid rgba(61,255,127,.55)', background: '#121513' }}>
          {/* 제목 표시줄 */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#000', padding: '8px 22px', fontFamily: pixel, fontSize: 30, color: 'rgba(61,255,127,.8)' }}>
            <span>C:\INTERNET\MY_RECORD.TXT</span>
            <span style={{ color: 'rgba(207,233,214,.5)' }}>_ □ ×</span>
          </div>

          <div style={{ flex: 1, display: 'flex', padding: '30px 50px', gap: 50, alignItems: 'center' }}>
            {/* 왼쪽: 배지 */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
              <div style={{ display: 'flex', padding: 20, border: '4px solid rgba(255,210,63,.6)', background: '#2a322c' }}>
                {rank ? <Sprite rank={rank} size={240} /> : <Sprite rank={RANKS[0]} size={240} locked />}
              </div>
              <span style={{ fontFamily: pixel, fontSize: 56, color: '#ffd23f' }}>{rank ? rank.level : 'Lv.0'}</span>
            </div>

            {/* 오른쪽: 기록 */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontFamily: pixel, fontSize: 28, letterSpacing: 6, color: 'rgba(61,255,127,.6)' }}>404: INTERNET NOT FOUND</span>
              <span style={{ fontSize: 54, color: '#3dff7f', marginTop: 4 }}>사라진 인터넷 박물관</span>
              {era && (
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 22 }}>
                  <span style={{ fontSize: 28, color: 'rgba(207,233,214,.6)' }}>나의 인터넷 시대</span>
                  <span style={{ fontFamily: pixel, fontSize: 48, color: '#3fd8d8' }}>{era}</span>
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 10 }}>
                <span style={{ fontFamily: pixel, fontSize: 120, lineHeight: 1, color: '#3dff7f' }}>{`${percent}%`}</span>
                <span style={{ fontSize: 30, color: '#cfe9d6' }}>{`아카이브 달성 · 기록 ${count}/${total}`}</span>
              </div>
              <div style={{ display: 'flex', gap: 5, marginTop: 12 }}>
                {Array.from({ length: blocks }, (_, i) => (
                  <div key={i} style={{ width: 26, height: 26, background: i < filled ? '#3dff7f' : 'rgba(61,255,127,.22)' }} />
                ))}
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
                {RANKS.map((r) => (
                  <Sprite key={r.level} rank={r} size={44} locked={count < r.min} />
                ))}
              </div>
            </div>
          </div>

          {/* 하단: 초대 */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '2px dashed rgba(61,255,127,.35)', padding: '14px 50px', fontSize: 30 }}>
            <span style={{ color: '#ffd23f' }}>▶ 나도 접속해보기</span>
            <span style={{ fontFamily: pixel, color: 'rgba(207,233,214,.6)' }}>{host}</span>
          </div>
        </div>
      </div>
    ),
    { width: W, height: H, ...(fonts.length ? { fonts } : {}), headers: { 'Cache-Control': 'public, max-age=86400, immutable' } },
  )
}
