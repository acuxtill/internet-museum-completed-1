import type { PhotoScene } from '@/lib/data/homepage'

/**
 * 사진첩용 "폰카 사진"을 코드로 그린다. (외부 이미지 없음, 저작권 문제 없음)
 * 160x120으로 그린 뒤 노이즈·색 뭉개짐·비네팅을 넣어 2000년대 폰카 느낌을 낸다.
 */
export const PHOTO_W = 160
export const PHOTO_H = 120

type Ctx = CanvasRenderingContext2D
type Rand = () => number

function mulberry32(seed: number): Rand {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const hash = (text: string) => [...text].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7)

function kit(ctx: Ctx) {
  const rect = (color: string, x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = color
    ctx.fillRect(x, y, w, h)
  }
  const circle = (color: string, x: number, y: number, r: number) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  const ellipse = (color: string, x: number, y: number, rx: number, ry: number) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
    ctx.fill()
  }
  const poly = (color: string, points: number[]) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(points[0], points[1])
    for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1])
    ctx.closePath()
    ctx.fill()
  }
  const line = (color: string, width: number, ...points: number[]) => {
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.beginPath()
    ctx.moveTo(points[0], points[1])
    for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1])
    ctx.stroke()
  }
  const glow = (x: number, y: number, r: number, rgb: string, alpha: number) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, `rgba(${rgb},${alpha})`)
    g.addColorStop(1, `rgba(${rgb},0)`)
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  const sky = (stops: [number, string][], y0: number, y1: number) => {
    const g = ctx.createLinearGradient(0, y0, 0, y1)
    stops.forEach(([at, color]) => g.addColorStop(at, color))
    ctx.fillStyle = g
    ctx.fillRect(0, y0, PHOTO_W, y1 - y0)
  }
  const text = (color: string, value: string, x: number, y: number, size: number, align: CanvasTextAlign = 'left') => {
    ctx.fillStyle = color
    ctx.font = `bold ${size}px sans-serif`
    ctx.textAlign = align
    ctx.textBaseline = 'top'
    ctx.fillText(value, x, y)
    ctx.textAlign = 'left'
  }
  /** 머리 + 어깨. y는 얼굴 중심 */
  const person = (x: number, y: number, shirt: string, hair: string, s = 1, skin = '#f1c9a5') => {
    rect(shirt, x - 8 * s, y + 6 * s, 16 * s, 26 * s)
    circle(shirt, x - 6 * s, y + 9 * s, 3 * s)
    circle(shirt, x + 6 * s, y + 9 * s, 3 * s)
    circle(hair, x, y - 1 * s, 6.6 * s)
    circle(skin, x, y + 1.6 * s, 5.2 * s)
    rect(hair, x - 5 * s, y - 3 * s, 10 * s, 2 * s)
  }
  const heart = (color: string, x: number, y: number, s: number) => {
    circle(color, x - s / 2, y, s / 2)
    circle(color, x + s / 2, y, s / 2)
    poly(color, [x - s, y + s * 0.15, x + s, y + s * 0.15, x, y + s * 1.2])
  }
  return { rect, circle, ellipse, poly, line, glow, sky, text, person, heart }
}

const SCENES: Record<'noraebang' | 'tteokbokki' | 'sportsday' | 'bus' | 'sticker' | 'birthday' | 'snow' | 'campfire', (ctx: Ctx, rnd: Rand) => void> = {
  noraebang(ctx, rnd) {
    const k = kit(ctx)
    k.rect('#1d0f2e', 0, 0, PHOTO_W, PHOTO_H)
    k.glow(80, 4, 40, '255,255,255', 0.25)
    const colors = ['255,79,216', '79,227,255', '255,242,122', '124,255,107']
    for (let i = 0; i < 40; i += 1) k.glow(rnd() * 160, rnd() * 90, 2 + rnd() * 4, colors[i % 4], 0.8)
    // TV + 가사
    k.rect('#0d0d0d', 42, 12, 76, 50)
    k.sky([[0, '#2e5fd0'], [1, '#13307a']], 15, 59)
    k.rect('#0d0d0d', 42, 59, 76, 3)
    k.rect('#0d0d0d', 42, 12, 3, 50)
    k.rect('#0d0d0d', 115, 12, 3, 50)
    k.text('#ffffff', '♪ 2절', 49, 19, 7)
    k.rect('#ffffff', 52, 42, 56, 3)
    k.rect('#ffd400', 52, 42, 31, 3)
    k.rect('#ffffff', 58, 49, 44, 3)
    k.rect('#2b2b2b', 36, 62, 88, 6)
    // 소파 + 테이블
    k.rect('#962033', 0, 86, PHOTO_W, 8)
    k.rect('#7a1424', 0, 94, PHOTO_W, 26)
    k.rect('#4a2e18', 26, 100, 108, 10)
    k.rect('#c9c9c9', 40, 96, 8, 5)
    k.rect('#c9c9c9', 112, 96, 6, 5)
    // 마이크 든 친구 + 탬버린 친구
    k.person(44, 56, '#e8e8e8', '#1a1a1a', 1.1)
    k.rect('#222222', 50, 56, 2.5, 9)
    k.circle('#555555', 51.2, 55, 2.6)
    k.person(120, 70, '#ff8fb1', '#3a2416')
    ctx.strokeStyle = '#f2c94c'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(132, 58, 5, 0, Math.PI * 2)
    ctx.stroke()
  },

  tteokbokki(ctx, rnd) {
    const k = kit(ctx)
    k.rect('#e8d3a8', 0, 0, PHOTO_W, 52)
    k.rect('#fffaf0', 8, 6, 74, 30)
    k.rect('#c0392b', 8, 6, 74, 3)
    k.text('#c0392b', '떡볶이 1,000', 12, 12, 8)
    k.text('#333333', '순대   1,500', 12, 23, 8)
    k.rect('#7a5a3a', 98, 4, 54, 34)
    k.rect('#a9d4ea', 101, 7, 48, 28)
    k.rect('#7a5a3a', 124, 7, 2, 28)
    // 테이블
    k.rect('#8c623f', 0, 50, PHOTO_W, 4)
    k.rect('#b5835a', 0, 54, PHOTO_W, 66)
    k.rect('#ffffff', 16, 66, 11, 15)
    k.rect('#dfe6ee', 16, 66, 11, 3)
    k.rect('#ffffff', 134, 70, 11, 15)
    // 철판 + 떡볶이
    k.ellipse('#2e2e2e', 80, 90, 58, 25)
    k.ellipse('#4a4a4a', 80, 88, 54, 22)
    k.ellipse('#b8261a', 80, 89, 48, 18)
    k.ellipse('#d9402a', 72, 84, 22, 7)
    for (let i = 0; i < 26; i += 1) {
      const a = rnd() * Math.PI * 2
      const r = Math.sqrt(rnd())
      const x = 80 + Math.cos(a) * 40 * r
      const y = 89 + Math.sin(a) * 14 * r
      k.rect('#f6d2a2', x - 4, y - 1.5, 8, 3)
      k.rect('#e0703f', x - 4, y + 0.5, 8, 1.5)
    }
    for (let i = 0; i < 5; i += 1) k.poly('#d9a066', [60 + i * 9, 80 + (i % 2) * 14, 68 + i * 9, 82 + (i % 2) * 14, 63 + i * 9, 88 + (i % 2) * 14])
    k.ellipse('#f5f0e1', 96, 92, 5, 4)
    k.ellipse('#f5f0e1', 64, 95, 5, 4)
    for (let i = 0; i < 14; i += 1) k.rect('#3f9c45', 50 + rnd() * 60, 80 + rnd() * 18, 2, 1)
    // 김
    for (let i = 0; i < 3; i += 1) {
      ctx.strokeStyle = 'rgba(255,255,255,0.35)'
      ctx.lineWidth = 2.5
      ctx.beginPath()
      ctx.moveTo(62 + i * 18, 76)
      ctx.bezierCurveTo(56 + i * 18, 64, 70 + i * 18, 58, 62 + i * 18, 44)
      ctx.stroke()
    }
    k.line('#dddddd', 1.5, 108, 104, 120, 84)
    k.line('#dddddd', 1.5, 112, 106, 126, 88)
  },

  sportsday(ctx, rnd) {
    const k = kit(ctx)
    k.sky([[0, '#6fbaf0'], [1, '#d3ecfb']], 0, 48)
    for (let i = 0; i < 3; i += 1) {
      const x = 20 + i * 52
      k.circle('#ffffff', x, 12, 6)
      k.circle('#ffffff', x + 7, 10, 7)
      k.circle('#ffffff', x + 14, 13, 5)
    }
    k.rect('#e6dccb', 8, 22, 144, 24)
    for (let r = 0; r < 2; r += 1) for (let c = 0; c < 12; c += 1) k.rect('#8fb0c8', 13 + c * 12, 26 + r * 9, 7, 5)
    for (let i = 0; i < 12; i += 1) k.circle('#3f8f4a', 6 + i * 14, 46, 7)
    // 만국기
    k.line('#555555', 0.8, 0, 6, 40, 12, 80, 9, 120, 13, 160, 7)
    const flags = ['#e53935', '#1e88e5', '#fdd835', '#43a047', '#ffffff', '#fb8c00']
    for (let i = 0; i < 20; i += 1) {
      const x = i * 8 + 2
      const y = 7 + Math.sin(i / 2.5) * 3
      k.rect(flags[i % flags.length], x, y, 5, 4)
    }
    // 운동장
    k.rect('#cf9a62', 0, 48, PHOTO_W, 72)
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'
    ctx.lineWidth = 1
    ;[46, 54, 62].forEach((ry) => {
      ctx.beginPath()
      ctx.ellipse(80, 106, 140 - (62 - ry), ry, 0, Math.PI, Math.PI * 2)
      ctx.stroke()
    })
    // 천막 + 관중
    for (let i = 0; i < 6; i += 1) k.rect(i % 2 ? '#ffffff' : '#2f6fd6', 4 + i * 7, 44, 7, 4)
    k.rect('#e8e8e8', 4, 48, 42, 8)
    const shirts = ['#ffffff', '#e53935', '#1e88e5', '#fdd835']
    for (let i = 0; i < 26; i += 1) {
      const x = 50 + i * 4.2
      k.rect(shirts[Math.floor(rnd() * 4)], x - 1.5, 54, 3.5, 4)
      k.circle('#2a1d14', x, 52.5, 1.8)
    }
    // 계주 선수들
    const runners: [number, number, string][] = [
      [62, 84, '#e53935'],
      [88, 88, '#1e88e5'],
      [40, 90, '#fdd835'],
    ]
    runners.forEach(([x, y, color]) => {
      k.line('#f1c9a5', 2.5, x - 2, y + 10, x - 8, y + 20)
      k.line('#f1c9a5', 2.5, x + 2, y + 10, x + 7, y + 19)
      k.rect('#1b1b4d', x - 4, y + 6, 8, 5)
      k.rect(color, x - 4, y - 4, 8, 11)
      k.line('#f1c9a5', 2, x + 3, y - 2, x + 9, y + 3)
      k.line('#f1c9a5', 2, x - 3, y - 2, x - 8, y - 6)
      k.circle('#1a1a1a', x + 1, y - 8, 3.5)
      k.circle('#f1c9a5', x + 1.6, y - 7.4, 2.8)
      k.rect(color, x - 2, y - 10, 7, 1.5)
    })
    k.rect('#ffeb3b', 70, 81, 5, 2)
  },

  bus(ctx, rnd) {
    const k = kit(ctx)
    k.sky([[0, '#2e2457'], [0.45, '#c94f7c'], [0.8, '#ff9d5c'], [1, '#ffcf7a']], 0, 82)
    k.glow(112, 62, 30, '255,214,140', 0.6)
    k.circle('#ffe1a6', 112, 62, 8)
    // 건물 실루엣
    let x = 0
    while (x < PHOTO_W) {
      const w = 8 + rnd() * 14
      const h = 10 + rnd() * 26
      k.rect('#2a1e3a', x, 80 - h, w + 1, h)
      for (let wy = 80 - h + 3; wy < 76; wy += 5)
        for (let wx = x + 2; wx < x + w - 2; wx += 4) if (rnd() < 0.25) k.rect('#ffcf6b', wx, wy, 1.5, 2)
      x += w
    }
    k.line('#1a1426', 0.8, 0, 30, 60, 36, 160, 28)
    k.line('#1a1426', 0.8, 0, 34, 70, 40, 160, 33)
    k.rect('#3a2f45', 0, 80, PHOTO_W, 8)
    for (let i = 0; i < 6; i += 1) k.rect('rgba(255,180,90,0.5)', rnd() * 150, 82 + rnd() * 4, 14, 1)
    // 버스 창틀 + 반사
    ctx.fillStyle = 'rgba(255,255,255,0.07)'
    ctx.beginPath()
    ctx.moveTo(20, 0)
    ctx.lineTo(60, 0)
    ctx.lineTo(30, 88)
    ctx.lineTo(-10, 88)
    ctx.fill()
    k.rect('#4f535a', 0, 0, PHOTO_W, 7)
    k.rect('#4f535a', 0, 0, 7, 120)
    k.rect('#4f535a', 94, 0, 6, 90)
    k.rect('#5b5f66', 0, 88, PHOTO_W, 32)
    k.rect('#6c7078', 0, 88, PHOTO_W, 3)
    k.rect('#2d5a8c', 14, 98, 74, 22)
    k.rect('#3b6fa6', 14, 98, 74, 4)
    k.rect('#cfcfcf', 26, 94, 50, 3)
  },

  sticker(ctx) {
    const k = kit(ctx)
    k.rect('#ffd6e8', 0, 0, PHOTO_W, PHOTO_H)
    for (let y = 4; y < PHOTO_H; y += 10) for (let x = (y / 10) % 2 ? 4 : 9; x < PHOTO_W; x += 10) k.circle('#ffffff', x, y, 1.4)
    k.text('#ff3d8b', 'BEST FRIEND ♡', 80, 3, 10, 'center')
    const bgs = ['#bfe6ff', '#fff3b0', '#d8ffd0', '#e8d6ff']
    const panels: [number, number][] = [
      [10, 18],
      [84, 18],
      [10, 68],
      [84, 68],
    ]
    panels.forEach(([px, py], i) => {
      k.rect('#ffffff', px - 2, py - 2, 70, 50)
      k.rect(bgs[i], px, py, 66, 46)
      ctx.save()
      ctx.beginPath()
      ctx.rect(px, py, 66, 46)
      ctx.clip()
      const tilt = i === 1 ? 3 : i === 3 ? -3 : 0
      k.person(px + 22, py + 22 + tilt, '#ffffff', '#2a1a10')
      k.person(px + 44, py + 22 - tilt, '#ff9cc2', '#111111')
      // 볼터치
      k.circle('rgba(255,120,150,0.5)', px + 19, py + 25 + tilt, 1.4)
      k.circle('rgba(255,120,150,0.5)', px + 47, py + 25 - tilt, 1.4)
      if (i % 2 === 0) {
        k.rect('#f1c9a5', px + 52, py + 12, 2, 7)
        k.rect('#f1c9a5', px + 55, py + 12, 2, 7)
        k.rect('#f1c9a5', px + 52, py + 18, 5, 4)
      }
      ctx.restore()
      k.heart('#ff4f9a', px + 8, py + 6, 4)
      k.text('#ffbf00', '★', px + 56, py + 34, 9)
    })
  },

  birthday(ctx) {
    const k = kit(ctx)
    k.rect('#140c08', 0, 0, PHOTO_W, PHOTO_H)
    k.glow(80, 70, 80, '255,170,80', 0.55)
    // 친구들 얼굴 (어둡게)
    ;[
      [26, 52, '#e53935'],
      [134, 50, '#1e88e5'],
      [80, 26, '#fdd835'],
    ].forEach(([x, y, hat]) => {
      k.person(x as number, y as number, '#3b2a20', '#120a06', 1.2, '#8a5a3c')
      k.poly(hat as string, [(x as number) - 5, (y as number) - 6, (x as number) + 5, (y as number) - 6, x as number, (y as number) - 18])
    })
    k.rect('#3a2316', 0, 86, PHOTO_W, 34)
    // 케이크
    k.ellipse('#d8d8d8', 80, 98, 42, 8)
    k.rect('#f7e1c4', 50, 76, 60, 20)
    k.ellipse('#f7e1c4', 80, 96, 30, 5)
    k.ellipse('#fff3e6', 80, 76, 30, 6)
    for (let i = 0; i < 9; i += 1) k.circle('#ffffff', 52 + i * 7, 79, 2.4)
    for (let i = 0; i < 5; i += 1) k.circle('#d6223a', 58 + i * 11, 74 + (i % 2), 2.2)
    k.rect('#5a3a24', 72, 83, 16, 6)
    // 촛불
    for (let i = 0; i < 5; i += 1) {
      const x = 62 + i * 9
      k.rect(i % 2 ? '#7fc8ff' : '#ff9ccc', x - 1, 62, 2.5, 12)
      k.glow(x, 58, 9, '255,210,110', 0.7)
      k.ellipse('#ffcf5a', x + 0.2, 58, 2, 3.5)
      k.ellipse('#fff6c9', x + 0.2, 59, 1, 1.6)
    }
  },

  snow(ctx, rnd) {
    const k = kit(ctx)
    k.sky([[0, '#0b1430'], [1, '#2a3a63']], 0, 92)
    // 집들
    const houses: [number, number, number][] = [
      [0, 50, 40],
      [38, 58, 34],
      [100, 46, 30],
      [128, 54, 34],
    ]
    houses.forEach(([x, y, w]) => {
      k.rect('#1c2540', x, y, w, 92 - y)
      k.poly('#e6edf6', [x - 3, y, x + w + 3, y, x + w / 2, y - 10])
      k.poly('#141b30', [x - 1, y + 1, x + w + 1, y + 1, x + w / 2, y - 7])
      if (rnd() < 0.8) k.rect('#ffd27a', x + 6, y + 8, 7, 6)
      if (rnd() < 0.6) k.rect('#ffd27a', x + w - 14, y + 12, 7, 6)
    })
    // 가로등
    k.rect('#2c2c2c', 118, 28, 3, 66)
    k.rect('#555555', 112, 26, 15, 4)
    ctx.fillStyle = 'rgba(255,220,140,0.22)'
    ctx.beginPath()
    ctx.moveTo(114, 30)
    ctx.lineTo(125, 30)
    ctx.lineTo(150, 94)
    ctx.lineTo(90, 94)
    ctx.fill()
    k.glow(119, 31, 22, '255,220,140', 0.7)
    // 눈 쌓인 길
    k.rect('#d9e3f0', 0, 92, PHOTO_W, 28)
    k.rect('#b8c6da', 0, 92, PHOTO_W, 2)
    k.glow(120, 96, 34, '255,230,170', 0.35)
    for (let i = 0; i < 8; i += 1) k.ellipse('#aebdd2', 74 + (i % 2) * 6, 118 - i * 4, 2, 1)
    // 뒷모습
    k.rect('#222222', 64, 90, 5, 8)
    k.rect('#222222', 72, 90, 5, 8)
    k.rect('#7a2e3a', 61, 66, 19, 26)
    k.circle('#7a2e3a', 63, 69, 3)
    k.circle('#7a2e3a', 78, 69, 3)
    k.rect('#f0e6d0', 62, 64, 17, 4)
    k.rect('#f0e6d0', 74, 64, 4, 10)
    k.circle('#1a1a1a', 70.5, 58, 6.5)
    // 눈송이
    for (let i = 0; i < 140; i += 1) {
      const s = rnd() < 0.2 ? 2 : 1
      k.rect(`rgba(255,255,255,${0.5 + rnd() * 0.5})`, rnd() * PHOTO_W, rnd() * PHOTO_H, s, s)
    }
  },

  campfire(ctx, rnd) {
    const k = kit(ctx)
    k.sky([[0, '#05070f'], [1, '#17244a']], 0, 50)
    for (let i = 0; i < 50; i += 1) k.rect('#ffffff', rnd() * PHOTO_W, rnd() * 46, 1, 1)
    k.glow(132, 14, 16, '244,239,208', 0.3)
    k.circle('#f4efd0', 132, 14, 5)
    k.rect('#0c1830', 0, 50, PHOTO_W, 20)
    for (let i = 0; i < 18; i += 1) k.rect('#29497a', rnd() * PHOTO_W, 52 + rnd() * 16, 6 + rnd() * 10, 1)
    for (let y = 52; y < 70; y += 3) k.rect('#c9c3a4', 129 + rnd() * 4, y, 3, 1)
    k.rect('#2b2218', 0, 70, PHOTO_W, 50)
    k.glow(80, 94, 80, '255,138,42', 0.6)
    // 뒷줄 (불빛 받은 얼굴)
    ;[30, 55, 105, 130].forEach((x, i) => k.person(x, 74 + (i % 2) * 2, '#5a3020', '#1a0f08', 0.9, '#c98a5a'))
    // 장작 + 불
    k.line('#4a2a14', 4, 66, 106, 94, 98)
    k.line('#4a2a14', 4, 66, 98, 94, 106)
    k.poly('#d9381e', [64, 102, 96, 102, 80, 66])
    k.poly('#ff8a1f', [68, 102, 92, 102, 81, 74])
    k.poly('#ffd84a', [73, 102, 87, 102, 80, 84])
    for (let i = 0; i < 14; i += 1) k.rect('#ffb347', 66 + rnd() * 28, 40 + rnd() * 30, 1, 1)
    // 앞줄 (뒷모습 실루엣)
    ;[18, 142].forEach((x) => k.person(x, 104, '#120b06', '#0a0604', 1.2, '#120b06'))
  },
}

const MORE_SCENES: Record<'patbingsu' | 'pcgame' | 'soccer' | 'ramen' | 'campus' | 'library', (ctx: Ctx, rnd: Rand) => void> = {
  patbingsu(ctx, rnd) {
    const k = kit(ctx)
    k.rect('#f7d9e3', 0, 0, PHOTO_W, 60)
    k.rect('#ffffff', 104, 6, 48, 34)
    k.rect('#bfe3f5', 107, 9, 42, 28)
    k.rect('#ffffff', 127, 9, 2, 28)
    k.text('#d9578a', '빙수 2,500', 10, 10, 8)
    k.rect('#f4efe8', 0, 58, PHOTO_W, 62)
    k.rect('#e6ddd2', 0, 58, PHOTO_W, 3)
    // 그릇 + 빙수
    k.ellipse('#d9e7f0', 80, 104, 40, 9)
    k.poly('#cfe2ee', [44, 70, 116, 70, 104, 102, 56, 102])
    k.ellipse('#ffffff', 80, 70, 36, 9)
    k.ellipse('#ffffff', 80, 60, 30, 16)
    k.ellipse('#7a2230', 80, 50, 18, 8)
    for (let i = 0; i < 16; i += 1) k.circle('#5a1520', 66 + rnd() * 28, 46 + rnd() * 8, 1.4)
    const fruit = ['#ff6b6b', '#ffd93d', '#6bcB77', '#ff9f43']
    for (let i = 0; i < 10; i += 1) k.rect(fruit[i % 4], 56 + rnd() * 48, 58 + rnd() * 12, 3, 3)
    for (let i = 0; i < 6; i += 1) k.rect('#f5e6c8', 60 + i * 7, 62 + (i % 2) * 4, 4, 4)
    k.line('#fff8d6', 2, 70, 44, 76, 58, 90, 52)
    k.line('#c0c0c0', 2, 112, 62, 136, 96)
    k.line('#c0c0c0', 2, 120, 58, 144, 92)
  },

  pcgame(ctx, rnd) {
    const k = kit(ctx)
    k.rect('#0b0b14', 0, 0, PHOTO_W, PHOTO_H)
    k.glow(6, 40, 34, '80,140,255', 0.35)
    k.glow(156, 44, 34, '120,255,160', 0.25)
    k.rect('#cfc8b8', 22, 6, 116, 88)
    ctx.save()
    ctx.beginPath()
    ctx.rect(28, 11, 104, 76)
    ctx.clip()
    k.sky([[0, '#4aa3df'], [1, '#a8dcff']], 11, 46)
    k.rect('#4caf50', 28, 46, 104, 41)
    k.rect('#c9a66b', 28, 62, 104, 7)
    for (let i = 0; i < 5; i += 1) {
      k.rect('#6d4c2f', 34 + i * 22, 40, 2, 7)
      k.circle('#2e7d32', 35 + i * 22, 38, 5)
    }
    k.rect('#d32f2f', 68, 54, 6, 8)
    k.circle('#f1c9a5', 71, 51, 3)
    k.rect('#ffeb3b', 75, 52, 1.5, 9)
    k.ellipse('#7cd36b', 94, 62, 7, 5)
    k.circle('#111111', 92, 61, 0.9)
    k.circle('#111111', 96, 61, 0.9)
    k.text('#ffe066', '-128', 88, 46, 7)
    k.rect('#330000', 30, 14, 40, 4)
    k.rect('#e53935', 30, 14, 29, 4)
    k.rect('#000033', 30, 19, 40, 3)
    k.rect('#1e88e5', 30, 19, 18, 3)
    k.text('#ffffff', 'Lv.47', 104, 14, 6)
    k.rect('rgba(0,0,0,0.6)', 28, 72, 104, 15)
    k.text('#7cff9a', '[길드] 검은용사: ㄱㄱ', 30, 74, 5)
    k.text('#ffffff', '철수: 30분만 더', 30, 80, 5)
    ctx.restore()
    for (let y = 11; y < 87; y += 2) k.rect('rgba(0,0,0,0.12)', 28, y, 104, 1)
    k.rect('#bdb6a8', 70, 94, 20, 6)
    k.rect('#d8d4cc', 16, 104, 104, 13)
    for (let r = 0; r < 3; r += 1) for (let c = 0; c < 16; c += 1) k.rect('#a9a49a', 18 + c * 6.3, 106 + r * 3.6, 5, 2.6)
    k.rect('#d32f2f', 132, 96, 10, 18)
    k.rect('#bbbbbb', 132, 95, 10, 2)
    k.rect('#ffffff', 132, 102, 10, 3)
    for (let i = 0; i < 6; i += 1) k.rect('rgba(120,180,255,0.4)', rnd() * 20, 20 + rnd() * 60, 1, 1)
  },

  soccer(ctx, rnd) {
    const k = kit(ctx)
    k.sky([[0, '#ff9a5a'], [1, '#ffdca0']], 0, 56)
    k.glow(124, 40, 30, '255,230,170', 0.6)
    k.circle('#fff1c4', 124, 40, 7)
    k.rect('#6e4f43', 0, 30, PHOTO_W, 26)
    for (let r = 0; r < 2; r += 1) for (let c = 0; c < 13; c += 1) k.rect(rnd() < 0.3 ? '#ffd27a' : '#4a3530', 4 + c * 12, 34 + r * 9, 7, 5)
    k.rect('#b98552', 0, 56, PHOTO_W, 64)
    for (let i = 0; i < 30; i += 1) k.rect('rgba(120,80,40,0.4)', rnd() * PHOTO_W, 58 + rnd() * 60, 3, 1)
    // 골대 + 그물
    for (let x = 14; x <= 74; x += 6) k.line('rgba(230,230,230,0.5)', 0.6, x, 40, x + 4, 66)
    for (let y = 44; y <= 64; y += 5) k.line('rgba(230,230,230,0.5)', 0.6, 15, y, 76, y)
    k.rect('#ffffff', 12, 38, 3, 32)
    k.rect('#ffffff', 74, 38, 3, 32)
    k.rect('#ffffff', 12, 37, 65, 3)
    // 긴 그림자 + 아이들
    ;[
      [96, 78, '#1e3a8a'],
      [126, 86, '#ffffff'],
      [56, 88, '#1e3a8a'],
    ].forEach(([x, y, shirt]) => {
      k.poly('rgba(60,30,10,0.35)', [(x as number) - 3, (y as number) + 20, (x as number) + 3, (y as number) + 20, (x as number) - 26, (y as number) + 30, (x as number) - 32, (y as number) + 30])
      k.line('#f1c9a5', 2, (x as number) - 2, (y as number) + 10, (x as number) - 5, (y as number) + 20)
      k.line('#f1c9a5', 2, (x as number) + 2, (y as number) + 10, (x as number) + 6, (y as number) + 19)
      k.rect('#222222', (x as number) - 4, (y as number) + 6, 8, 5)
      k.rect(shirt as string, (x as number) - 4, (y as number) - 4, 8, 11)
      k.circle('#1a1a1a', x as number, (y as number) - 8, 3.5)
      k.circle('#f1c9a5', (x as number) + 0.5, (y as number) - 7.4, 2.8)
    })
    k.circle('#ffffff', 112, 104, 4)
    k.circle('#222222', 111, 103, 1.2)
  },

  ramen(ctx, rnd) {
    const k = kit(ctx)
    k.rect('#7b5a3c', 0, 0, PHOTO_W, PHOTO_H)
    for (let i = 0; i < 12; i += 1) k.rect('#6a4b30', 0, i * 10 + rnd() * 4, PHOTO_W, 1)
    k.poly('#e8e4d8', [20, 20, 140, 12, 150, 112, 12, 116])
    for (let i = 0; i < 16; i += 1) k.rect('#9a968a', 24 + (i % 2) * 64, 26 + Math.floor(i / 2) * 11, 52, 2)
    k.rect('#c9a24a', 22, 60, 14, 6)
    k.rect('#c9a24a', 120, 60, 14, 6)
    k.ellipse('#a8842f', 78, 68, 50, 36)
    k.ellipse('#c9a24a', 78, 66, 48, 34)
    k.ellipse('#b5371f', 78, 66, 42, 29)
    ctx.strokeStyle = '#f1d27a'
    ctx.lineWidth = 1.6
    for (let i = 0; i < 26; i += 1) {
      const x = 46 + rnd() * 62
      const y = 50 + rnd() * 34
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.bezierCurveTo(x + 4, y - 4, x + 8, y + 4, x + 12, y)
      ctx.stroke()
    }
    k.ellipse('#ffffff', 64, 58, 9, 7)
    k.circle('#ffb300', 64, 58, 4)
    for (let i = 0; i < 10; i += 1) k.circle('#7cc35a', 72 + rnd() * 30, 52 + rnd() * 26, 1.6)
    k.line('#d8b27a', 2.5, 96, 18, 136, 84)
    k.line('#d8b27a', 2.5, 102, 16, 140, 80)
    k.circle('#eeeeee', 140, 104, 13)
    for (let i = 0; i < 9; i += 1) k.rect('#d84a2b', 132 + rnd() * 14, 98 + rnd() * 10, 4, 3)
  },

  campus(ctx, rnd) {
    const k = kit(ctx)
    k.sky([[0, '#8fc7ef'], [1, '#dcf0fc']], 0, 70)
    k.rect('#a8452e', 18, 26, 124, 44)
    for (let y = 30; y < 70; y += 4) k.rect('#963b26', 18, y, 124, 1)
    for (let r = 0; r < 3; r += 1) for (let c = 0; c < 10; c += 1) if (c !== 4 && c !== 5) k.rect('#e8e2d0', 24 + c * 12, 32 + r * 12, 6, 7)
    k.rect('#a8452e', 68, 6, 24, 22)
    k.poly('#6d2b1c', [64, 8, 96, 8, 80, -4])
    k.circle('#ffffff', 80, 16, 6)
    k.line('#333333', 1, 80, 16, 80, 12)
    k.line('#333333', 1, 80, 16, 83, 17)
    k.rect('#fdfaf2', 34, 46, 92, 10)
    k.text('#c0392b', '축 2004 대동제', 80, 47, 7, 'center')
    k.rect('#5a2a1a', 72, 58, 16, 12)
    k.rect('#cfc6b4', 0, 70, PHOTO_W, 50)
    for (let i = 0; i < 8; i += 1) k.line('#bdb3a0', 0.6, 0, 74 + i * 6, PHOTO_W, 74 + i * 6)
    const leaves = ['#e08a2a', '#c8501e', '#f2b134']
    ;[8, 30, 130, 152].forEach((x, i) => {
      k.rect('#5a3a20', x - 1.5, 58, 3, 16)
      k.circle(leaves[i % 3], x, 54, 10)
      k.circle(leaves[(i + 1) % 3], x + 5, 50, 7)
    })
    ;[
      [52, 86, '#2f4f8f'],
      [98, 92, '#f0e6d0'],
      [116, 82, '#7a2e3a'],
    ].forEach(([x, y, c]) => {
      k.rect('#333333', (x as number) - 3, (y as number) + 8, 2, 8)
      k.rect('#333333', (x as number) + 1, (y as number) + 8, 2, 8)
      k.rect(c as string, (x as number) - 4, y as number, 8, 10)
      k.circle('#2a1a10', x as number, (y as number) - 4, 3.4)
      k.rect('#6b4b2a', (x as number) + 3, (y as number) + 2, 3, 5)
    })
    for (let i = 0; i < 24; i += 1) k.rect(leaves[i % 3], rnd() * PHOTO_W, 72 + rnd() * 46, 2, 1.5)
  },

  library(ctx, rnd) {
    const k = kit(ctx)
    k.rect('#1c1712', 0, 0, PHOTO_W, PHOTO_H)
    k.rect('#3e2c1d', 0, 0, PHOTO_W, 58)
    const spines = ['#7a2e2e', '#2e4a7a', '#3e6b3a', '#b08a3a', '#5a3a6a', '#8a8a8a']
    for (let shelf = 0; shelf < 3; shelf += 1) {
      let x = 2
      while (x < PHOTO_W - 2) {
        const w = 3 + rnd() * 4
        const h = 12 + rnd() * 5
        k.rect(spines[Math.floor(rnd() * spines.length)], x, 4 + shelf * 18 + (17 - h), w, h)
        x += w + 0.6
      }
      k.rect('#2a1d12', 0, 21 + shelf * 18, PHOTO_W, 2)
    }
    ctx.fillStyle = 'rgba(0,0,0,0.35)'
    ctx.fillRect(0, 0, PHOTO_W, 58)
    k.rect('#8a6440', 0, 58, PHOTO_W, 62)
    k.glow(118, 70, 70, '255,210,140', 0.5)
    k.poly('#2e2e2e', [104, 52, 128, 52, 122, 62, 110, 62])
    k.line('#2e2e2e', 2, 116, 62, 124, 82, 118, 96)
    k.ellipse('#2e2e2e', 118, 98, 8, 2)
    // 펼친 책
    k.poly('#f5f0e1', [26, 74, 70, 70, 70, 108, 22, 110])
    k.poly('#fbf7ec', [70, 70, 112, 74, 116, 110, 70, 108])
    k.line('#c9c0a8', 1, 70, 70, 70, 108)
    for (let i = 0; i < 8; i += 1) {
      k.rect('#a9a28e', 30, 78 + i * 3.6, 34, 1)
      k.rect('#a9a28e', 76, 78 + i * 3.6, 34, 1)
    }
    k.rect('rgba(255,235,59,0.55)', 76, 84, 24, 2.5)
    k.rect('#3b2a1a', 132, 82, 9, 15)
    k.rect('#e0c080', 132, 86, 9, 5)
    k.rect('#dddddd', 8, 92, 9, 14)
    k.rect('#555555', 9, 94, 7, 5)
    k.line('#ffffff', 0.8, 12, 92, 14, 80, 22, 76)
  },
}

/* ------------------------------------------------------------------ */
/* 일촌들의 프로필 사진 (정사각형)                                         */
/* ------------------------------------------------------------------ */

export type PortraitId = 'yeonghee' | 'cheolsu' | 'minsu' | 'jieun'
export const PORTRAIT_SIZE = 96

function drawPortrait(ctx: Ctx, id: PortraitId, rnd: Rand) {
  const k = kit(ctx)
  const S = PORTRAIT_SIZE
  const specs = {
    yeonghee: { bg: ['#ffc4dc', '#fff0f6'], hair: '#3a2418', style: 'long', shirt: '#ff9cc2', eyes: 'big', tilt: -0.2, dx: 0, dy: 0 },
    cheolsu: { bg: ['#0d1b3a', '#24477e'], hair: '#111111', style: 'short', shirt: '#1d4ed8', eyes: 'normal', tilt: 0, dx: 0, dy: 0 },
    minsu: { bg: ['#e9e2d0', '#d3c8ad'], hair: '#262626', style: 'messy', shirt: '#8a8f96', eyes: 'sleepy', tilt: 0.06, dx: -10, dy: 12 },
    jieun: { bg: ['#f3e4cb', '#d6b98f'], hair: '#6b3e22', style: 'bob', shirt: '#f3efe6', eyes: 'normal', tilt: 0.08, dx: 0, dy: 0 },
  } as const
  const p = specs[id]
  const g = ctx.createLinearGradient(0, 0, 0, S)
  g.addColorStop(0, p.bg[0])
  g.addColorStop(1, p.bg[1])
  ctx.fillStyle = g
  ctx.fillRect(0, 0, S, S)

  // 배경 소품
  if (id === 'yeonghee') for (let i = 0; i < 7; i += 1) k.heart('rgba(255,90,150,0.45)', 8 + rnd() * 80, 6 + rnd() * 30, 3)
  if (id === 'cheolsu') k.glow(80, 20, 40, '120,200,255', 0.35)
  if (id === 'jieun') {
    k.rect('rgba(255,255,255,0.5)', 58, 4, 34, 40)
    k.rect('#b08a5f', 74, 4, 2, 40)
    k.rect('#b08a5f', 58, 23, 34, 2)
  }

  ctx.save()
  ctx.translate(48 + p.dx, 52 + p.dy)
  ctx.rotate(p.tilt)
  ctx.translate(-48, -52)
  const skin = '#f3cfae'
  if (p.style === 'long') {
    k.ellipse(p.hair, 48, 46, 25, 28)
    k.rect(p.hair, 23, 46, 50, 42)
  }
  if (p.style === 'bob') {
    k.ellipse(p.hair, 48, 44, 25, 25)
    k.rect(p.hair, 23, 44, 50, 20)
  }
  k.ellipse(p.shirt, 48, 104, 42, 26)
  k.rect(skin, 42, 62, 12, 14)
  k.ellipse(skin, 48, 46, 18, 21)
  // 앞머리
  if (p.style === 'long' || p.style === 'bob') {
    k.ellipse(p.hair, 48, 31, 20, 11)
    k.poly(p.hair, [30, 30, 46, 30, 34, 44])
    k.poly(p.hair, [50, 30, 66, 30, 62, 42])
  } else {
    k.ellipse(p.hair, 48, 30, 20, 12)
    const tips = p.style === 'messy' ? 7 : 6
    for (let i = 0; i < tips; i += 1) {
      const x = 30 + i * (36 / (tips - 1))
      k.poly(p.hair, [x - 4, 32, x + 4, 32, x + (p.style === 'messy' ? (i % 2 ? 5 : -5) : 0), p.style === 'messy' ? 18 + (i % 3) * 3 : 20])
    }
    k.rect(p.hair, 29, 30, 38, 8)
  }
  // 눈, 볼, 입
  if (p.eyes === 'big') {
    k.ellipse('#1a1a1a', 41, 48, 2.8, 3.4)
    k.ellipse('#1a1a1a', 55, 48, 2.8, 3.4)
    k.circle('#ffffff', 42, 47, 1)
    k.circle('#ffffff', 56, 47, 1)
  } else if (p.eyes === 'sleepy') {
    k.rect('#1a1a1a', 38, 49, 6, 1.5)
    k.rect('#1a1a1a', 52, 49, 6, 1.5)
  } else {
    k.ellipse('#1a1a1a', 41, 48, 1.8, 2.2)
    k.ellipse('#1a1a1a', 55, 48, 1.8, 2.2)
  }
  k.circle('rgba(255,120,140,0.35)', 37, 55, 3)
  k.circle('rgba(255,120,140,0.35)', 59, 55, 3)
  if (p.eyes === 'sleepy') k.rect('#a0504a', 45, 60, 6, 1.2)
  else {
    ctx.strokeStyle = '#b0453f'
    ctx.lineWidth = 1.4
    ctx.beginPath()
    ctx.arc(48, 57, 4, 0.2, Math.PI - 0.2)
    ctx.stroke()
  }
  ctx.restore()

  // 앞쪽 소품
  if (id === 'yeonghee') {
    k.text('#ffd400', '★', 26, 26, 10)
    k.rect(skin, 72, 54, 3, 10)
    k.rect(skin, 76, 53, 3, 11)
    k.rect(skin, 71, 62, 9, 8)
  }
  if (id === 'cheolsu') {
    ctx.strokeStyle = '#2b2b2b'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.arc(48, 46, 23, Math.PI * 1.05, Math.PI * 1.95)
    ctx.stroke()
    k.rect('#2b2b2b', 22, 40, 7, 14)
    k.rect('#2b2b2b', 67, 40, 7, 14)
    k.line('#2b2b2b', 1.5, 26, 54, 34, 62, 40, 62)
    k.rect('#ffffff', 40, 82, 16, 3)
  }
  if (id === 'minsu') {
    k.line('#d8d8d8', 1.2, 30, 80, 30, 92)
    k.line('#d8d8d8', 1.2, 46, 80, 46, 92)
  }
  if (id === 'jieun') {
    ctx.strokeStyle = '#3a2a20'
    ctx.lineWidth = 1.2
    ctx.beginPath()
    ctx.arc(41, 48, 5, 0, Math.PI * 2)
    ctx.moveTo(60, 48)
    ctx.arc(55, 48, 5, 0, Math.PI * 2)
    ctx.moveTo(46, 48)
    ctx.lineTo(50, 48)
    ctx.stroke()
    k.rect('#b0413e', 30, 72, 36, 7)
    k.rect('#b0413e', 54, 72, 7, 18)
  }
  phoneCamera(ctx, rnd, S, S)
}

export function drawPortraitPhoto(ctx: Ctx, id: PortraitId) {
  const rnd = mulberry32(hash(`portrait-${id}`))
  ctx.clearRect(0, 0, PORTRAIT_SIZE, PORTRAIT_SIZE)
  drawPortrait(ctx, id, rnd)
}

/** 폰카 느낌 후처리: 노이즈 + 색 뭉개짐 + 비네팅 + 약간 따뜻한 색감 */
function phoneCamera(ctx: Ctx, rnd: Rand, W = PHOTO_W, H = PHOTO_H) {
  const image = ctx.getImageData(0, 0, W, H)
  const d = image.data
  const q = 10
  for (let y = 0; y < H; y += 1) {
    for (let x = 0; x < W; x += 1) {
      const i = (y * W + x) * 4
      const dx = (x - W / 2) / (W / 2)
      const dy = (y - H / 2) / (H / 2)
      const v = 1 - 0.3 * (dx * dx + dy * dy)
      const n = (rnd() - 0.5) * 20
      d[i] = Math.round(((d[i] + n + 6) * v) / q) * q
      d[i + 1] = Math.round(((d[i + 1] + n) * v) / q) * q
      d[i + 2] = Math.round(((d[i + 2] + n - 5) * v) / q) * q
    }
  }
  ctx.putImageData(image, 0, 0)
}

export function drawPhotoScene(ctx: Ctx, scene: PhotoScene) {
  const rnd = mulberry32(hash(scene))
  ctx.clearRect(0, 0, PHOTO_W, PHOTO_H)
  const all = { ...SCENES, ...MORE_SCENES }
  all[scene](ctx, rnd)
  phoneCamera(ctx, rnd)
}
