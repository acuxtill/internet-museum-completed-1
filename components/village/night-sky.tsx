/**
 * 인터넷 마을 뒤편의 밤 풍경: 별, 달, 별똥별, 먼 아파트 불빛, 전봇대와 전깃줄.
 * 전부 CSS/SVG로 그린 장식이라 스크린리더에서는 숨긴다.
 */

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

type Block = { x: number; w: number; h: number; lit: { x: number; y: number }[] }

function makeSkyline(seed: number, minH: number, maxH: number, litChance: number): Block[] {
  const r = seeded(seed)
  const blocks: Block[] = []
  let x = -10
  while (x < 1210) {
    const w = 34 + Math.floor(r() * 46)
    const h = minH + Math.floor(r() * (maxH - minH))
    const lit: Block['lit'] = []
    for (let wy = 10; wy < h - 8; wy += 9) {
      for (let wx = 6; wx < w - 6; wx += 8) if (r() < litChance) lit.push({ x: x + wx, y: 220 - h + wy })
    }
    blocks.push({ x, w, h, lit })
    x += w + 3 + Math.floor(r() * 10)
  }
  return blocks
}

const FAR = makeSkyline(11, 60, 150, 0.1)
const NEAR = makeSkyline(29, 30, 85, 0.06)

const STARS = (() => {
  const r = seeded(5)
  return Array.from({ length: 70 }, () => ({
    left: `${(r() * 100).toFixed(2)}%`,
    top: `${(r() * 58).toFixed(2)}%`,
    size: r() < 0.15 ? 2 : 1,
    delay: `${(r() * 4).toFixed(2)}s`,
    duration: `${(2.4 + r() * 3).toFixed(2)}s`,
  }))
})()

const POLES = [70, 390, 710, 1030]

export function NightSky({ compact = false }: { compact?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* 하늘 */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020403] via-[#04100a] to-[#0a2615]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_70%_60%_at_50%_100%,rgba(61,255,127,0.13),transparent_70%)]" />

      {/* 별 */}
      {STARS.map((star, index) => (
        <span
          key={index}
          className="twinkle absolute block rounded-full bg-[#d9ffe6]"
          style={{ left: star.left, top: star.top, width: star.size, height: star.size, animationDelay: star.delay, animationDuration: star.duration }}
        />
      ))}

      {/* 별똥별 */}
      {!compact && (
        <span className="shooting-star absolute left-[38%] top-[10%] block h-px w-28 bg-gradient-to-r from-white to-transparent" />
      )}

      {/* 달 */}
      <div className={compact ? 'absolute right-6 top-4' : 'absolute right-[9%] top-[11%]'}>
        <span className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(255,210,63,0.18),transparent_65%)]" />
        <span
          className={compact ? 'relative block h-8 w-8 rounded-full' : 'relative block h-14 w-14 rounded-full'}
          style={{ boxShadow: compact ? 'inset -7px 4px 0 0 var(--warn)' : 'inset -13px 7px 0 0 var(--warn)' }}
        />
      </div>

      {/* 먼 아파트 단지 */}
      <svg
        viewBox="0 0 1200 220"
        preserveAspectRatio="xMidYMax slice"
        className={compact ? 'absolute inset-x-0 bottom-0 h-20 w-full' : 'absolute inset-x-0 bottom-[86px] h-[220px] w-full'}
      >
        {FAR.map((b) => (
          <rect key={`f${b.x}`} x={b.x} y={220 - b.h} width={b.w} height={b.h} fill="#0c2a17" />
        ))}
        {FAR.flatMap((b) => b.lit).map((w, i) => (
          <rect key={`fw${i}`} x={w.x} y={w.y} width="3" height="3" fill="#ffd23f" opacity={0.45 + (i % 3) * 0.17} />
        ))}
        {NEAR.map((b) => (
          <rect key={`n${b.x}`} x={b.x} y={220 - b.h} width={b.w} height={b.h} fill="#113a20" />
        ))}
        {NEAR.flatMap((b) => b.lit).map((w, i) => (
          <rect key={`nw${i}`} x={w.x} y={w.y} width="3" height="3" fill={i % 4 === 0 ? '#3fd8d8' : '#ffe9a8'} opacity="0.55" />
        ))}
      </svg>

      {/* 전봇대 + 전깃줄 */}
      {!compact && (
        <svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-[86px] h-[300px] w-full">
          {POLES.slice(0, -1).map((x, i) => {
            const next = POLES[i + 1]
            const mid = (x + next) / 2
            return (
              <g key={x} fill="none" stroke="#1f4a2c" strokeWidth="1.2">
                <path d={`M${x - 18},58 Q${mid - 18},92 ${next - 18},58`} />
                <path d={`M${x + 18},58 Q${mid + 18},92 ${next + 18},58`} />
                <path d={`M${x - 10},78 Q${mid},108 ${next - 10},78`} />
              </g>
            )
          })}
          {POLES.map((x) => (
            <g key={`p${x}`} fill="#12301c">
              <rect x={x - 3} y="50" width="6" height="250" />
              <rect x={x - 24} y="56" width="48" height="4" />
              <rect x={x - 14} y="76" width="28" height="3" />
              <rect x={x - 20} y="52" width="3" height="5" fill="#2b6a40" />
              <rect x={x + 17} y="52" width="3" height="5" fill="#2b6a40" />
            </g>
          ))}
          {/* 전깃줄 위의 새 두 마리 */}
          <g fill="#12301c">
            <ellipse cx="552" cy="72" rx="5" ry="3.5" />
            <circle cx="556" cy="68" r="2.4" />
            <ellipse cx="566" cy="73" rx="4.5" ry="3.2" />
            <circle cx="562" cy="69.5" r="2.2" />
          </g>
        </svg>
      )}
    </div>
  )
}
