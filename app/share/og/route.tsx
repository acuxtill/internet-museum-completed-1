import { ImageResponse } from 'next/og'
import type { CSSProperties } from 'react'
import { RANKS, rankFor, spritePixels, type Rank } from '@/lib/data/ranks'
import { parseShare, periodText } from '@/lib/share'
import { SITE_URL } from '@/lib/site'

/**
 * 공유 링크 미리보기(OG) 이미지: 친구가 카톡·SNS에서 링크를 받으면 보이는 카드.
 * 공유 페이지와 같은 그 시절 PC 창 모양. /share/og?c=17&p=2006-2010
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

// 그 시절 창 테두리
const bevel: CSSProperties = {
  borderStyle: 'solid',
  borderWidth: 3,
  borderColor: '#ffffff #404040 #404040 #ffffff',
}
const inset: CSSProperties = {
  borderStyle: 'solid',
  borderWidth: 3,
  borderColor: '#808080 #ffffff #ffffff #808080',
}

export async function GET(request: Request) {
  const params = Object.fromEntries(new URL(request.url).searchParams)
  const { count, total, percent, period } = parseShare(params)
  const rank = rankFor(count)
  const era = periodText(period)
  const host = SITE_URL.replace(/^https?:\/\//, '')

  const korean =
    '2000년대 미니홈피·채팅방·플래시 게임·PC통신 체험관 친구의 인터넷 기록 - 기록 카드 파일 편집 보기 도움말 쪽지가 도착했습니다 사라진 인터넷 박물관에 다녀왔어요 시대 모은 기록 개 달성률 아카이브 복원 중 완료 나도 접속해보기 시작 기억 안 남 ㅋ 플로피 디스크 볼 마우스 모니터 안테나 신호 반짝 별 왕관'
  const latin = `0123456789%/—-.:!()_□×LvMAXCRT FEVH ${host}`
  const [gothic, vt] = await Promise.all([loadFont('Nanum+Gothic', korean + latin, 700), loadFont('VT323', latin)])
  const fonts = [
    ...(vt ? [{ name: 'VT323', data: vt, weight: 400 as const, style: 'normal' as const }] : []),
    ...(gothic ? [{ name: 'Gothic', data: gothic, weight: 700 as const, style: 'normal' as const }] : []),
  ]
  const blocks = 22
  const filled = Math.round((percent / 100) * blocks)
  const titleBtn: CSSProperties = { ...bevel, width: 34, height: 30, background: '#c0c0c0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontSize: 20 }

  return new ImageResponse(
    (
      <div style={{ width: W, height: H, display: 'flex', flexDirection: 'column', background: '#008080', fontFamily: 'Gothic', color: '#000' }}>
        <div style={{ flex: 1, display: 'flex', padding: '26px 40px 18px' }}>
          {/* 창 */}
          <div style={{ ...bevel, flex: 1, display: 'flex', flexDirection: 'column', background: '#c0c0c0', padding: 4, boxShadow: '8px 8px 0 rgba(0,0,0,.35)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'linear-gradient(90deg, #000080, #1084d0)', padding: '6px 8px', color: '#fff' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 26 }}>
                <Sprite rank={RANKS[0]} size={28} />
                <span>친구의 인터넷 기록 - 기록 카드</span>
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                <div style={titleBtn}>_</div>
                <div style={titleBtn}>□</div>
                <div style={{ ...titleBtn, marginLeft: 4 }}>×</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 26, padding: '4px 10px', fontSize: 22 }}>
              <span>파일(F)</span>
              <span>편집(E)</span>
              <span>보기(V)</span>
              <span>도움말(H)</span>
            </div>

            <div style={{ flex: 1, display: 'flex', gap: 30, padding: '8px 24px 16px' }}>
              {/* 배지 */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                <div style={{ ...inset, display: 'flex', background: '#dfdfdf', padding: 14 }}>
                  {rank ? <Sprite rank={rank} size={228} /> : <Sprite rank={RANKS[0]} size={228} locked />}
                </div>
                <span style={{ fontSize: 28 }}>{rank ? `${rank.level} ${rank.item}` : 'Lv.0'}</span>
              </div>

              {/* 속성 */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span style={{ fontSize: 30 }}>친구가 사라진 인터넷 박물관에 다녀왔어요!</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {era && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 26 }}>
                        <span style={{ width: 150 }}>인터넷 시대:</span>
                        <span style={{ ...inset, background: '#fff', padding: '4px 14px', minWidth: 230 }}>{era}</span>
                      </div>
                    )}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 26 }}>
                      <span style={{ width: 150 }}>모은 기록:</span>
                      <span style={{ ...inset, background: '#fff', padding: '4px 14px', minWidth: 230 }}>{`${count} / ${total} 개`}</span>
                    </div>
                  </div>
                  <span style={{ fontFamily: 'VT323, Gothic', fontSize: 130, lineHeight: 1, color: '#000080' }}>{`${percent}%`}</span>
                </div>
                <span style={{ fontSize: 24, marginTop: 6 }}>{`아카이브 복원 중... ${percent}% 완료`}</span>
                <div style={{ ...inset, display: 'flex', gap: 4, background: '#fff', padding: 5, height: 46 }}>
                  {Array.from({ length: blocks }, (_, i) => (
                    <div key={i} style={{ flex: 1, background: i < filled ? '#000080' : 'transparent' }} />
                  ))}
                </div>
                <span style={{ fontSize: 24, color: '#303030' }}>2000년대 미니홈피·채팅방·플래시 게임·PC통신 체험관</span>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                  <div style={{ display: 'flex', gap: 10 }}>
                    {RANKS.map((r) => (
                      <Sprite key={r.level} rank={r} size={46} locked={count < r.min} />
                    ))}
                  </div>
                  <div style={{ ...bevel, display: 'flex', background: '#c0c0c0', padding: '10px 26px', fontSize: 28, outline: '2px solid #000' }}>나도 접속해보기</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 작업 표시줄 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 56, background: '#c0c0c0', borderTop: '3px solid #fff', padding: '0 8px', fontSize: 24 }}>
          <div style={{ ...bevel, display: 'flex', alignItems: 'center', gap: 8, height: 44, padding: '0 14px' }}>
            <Sprite rank={RANKS[0]} size={26} />
            <span>시작</span>
          </div>
          <div style={{ ...inset, display: 'flex', alignItems: 'center', height: 44, padding: '0 14px', background: '#dfdfdf' }}>친구의 인터넷 기록</div>
          <div style={{ ...inset, display: 'flex', alignItems: 'center', height: 44, padding: '0 16px', marginLeft: 'auto', fontFamily: 'VT323, Gothic', fontSize: 30 }}>{host}</div>
        </div>
      </div>
    ),
    { width: W, height: H, ...(fonts.length ? { fonts } : {}), headers: { 'Cache-Control': 'public, max-age=86400, immutable' } },
  )
}
