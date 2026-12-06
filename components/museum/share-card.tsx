'use client'

import { useState } from 'react'
import { Download, Share2, X } from 'lucide-react'
import { RANKS, rankFor, spritePixels, type Rank } from '@/lib/data/ranks'
import { periodText, shareUrl } from '@/lib/share'
import { SITE_URL } from '@/lib/site'
import type { MemoryPeriod } from '@/lib/stores'

const SIZE = 1080
const WIN = { face: '#c0c0c0', light: '#dfdfdf', white: '#ffffff', shadow: '#808080', dark: '#404040', navy: '#000080', desktop: '#008080' }

/** 굴림 같은 그 시절 고딕 + 숫자는 픽셀 글꼴 (next/font가 붙인 실제 이름을 CSS 변수에서 읽는다) */
function fontStack() {
  const style = getComputedStyle(document.documentElement)
  const pixel = style.getPropertyValue('--font-vt323').trim() || 'monospace'
  const sans = `Gulim, '굴림', Dotum, '돋움', 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif`
  return { pixel: `${pixel}, ${sans}`, sans }
}

function drawSprite(ctx: CanvasRenderingContext2D, rank: Rank, x: number, y: number, px: number, locked = false) {
  for (const pixel of spritePixels(rank.sprite, locked)) {
    ctx.fillStyle = pixel.color
    ctx.fillRect(x + pixel.x * px, y + pixel.y * px, px, px)
  }
}

/** 튀어나온 회색 테두리 (창, 버튼) */
function bevel(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, t = 3) {
  ctx.fillStyle = WIN.face
  ctx.fillRect(x, y, w, h)
  ctx.fillStyle = WIN.white
  ctx.fillRect(x, y, w, t)
  ctx.fillRect(x, y, t, h)
  ctx.fillStyle = WIN.dark
  ctx.fillRect(x, y + h - t, w, t)
  ctx.fillRect(x + w - t, y, t, h)
  ctx.fillStyle = WIN.shadow
  ctx.fillRect(x + t, y + h - t * 2, w - t * 2, t)
  ctx.fillRect(x + w - t * 2, y + t, t, h - t * 2)
}

/** 들어간 테두리 (입력칸, 진행 막대) */
function inset(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, fill: string, t = 3) {
  ctx.fillStyle = fill
  ctx.fillRect(x, y, w, h)
  ctx.fillStyle = WIN.shadow
  ctx.fillRect(x, y, w, t)
  ctx.fillRect(x, y, t, h)
  ctx.fillStyle = WIN.white
  ctx.fillRect(x, y + h - t, w, t)
  ctx.fillRect(x + w - t, y, t, h)
}

async function drawCard({ count, total, period }: { count: number; total: number; period: MemoryPeriod | null }) {
  const fonts = fontStack()
  await document.fonts.load(`40px ${fonts.pixel}`, '0%').catch(() => {})

  const canvas = document.createElement('canvas')
  canvas.width = SIZE
  canvas.height = SIZE
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('canvas unsupported')

  const percent = total ? Math.round((count / total) * 100) : 0
  const rank = rankFor(count)
  const era = periodText(period)
  const host = SITE_URL.replace(/^https?:\/\//, '')
  const text = (value: string, x: number, y: number, font: string, color = '#000', align: CanvasTextAlign = 'left') => {
    ctx.font = font
    ctx.fillStyle = color
    ctx.textAlign = align
    ctx.fillText(value, x, y)
  }
  ctx.textBaseline = 'middle'

  // 바탕화면
  ctx.fillStyle = WIN.desktop
  ctx.fillRect(0, 0, SIZE, SIZE)

  // 작업 표시줄
  const barH = 70
  const barY = SIZE - barH
  ctx.fillStyle = WIN.face
  ctx.fillRect(0, barY, SIZE, barH)
  ctx.fillStyle = WIN.white
  ctx.fillRect(0, barY, SIZE, 3)
  bevel(ctx, 8, barY + 10, 140, 50)
  drawSprite(ctx, RANKS[0], 22, barY + 17, 3)
  text('시작', 66, barY + 36, `bold 28px ${fonts.sans}`)
  inset(ctx, 160, barY + 10, 330, 50, WIN.light)
  drawSprite(ctx, RANKS[0], 174, barY + 23, 2)
  text('내 인터넷 기록', 210, barY + 36, `bold 24px ${fonts.sans}`)
  inset(ctx, SIZE - 330, barY + 10, 322, 50, WIN.face)
  text(host, SIZE - 169, barY + 36, `32px ${fonts.pixel}`, '#000', 'center')

  // 창
  const wx = 56
  const wy = 52
  const ww = SIZE - wx * 2
  const wh = barY - wy - 40
  ctx.fillStyle = 'rgba(0,0,0,.35)'
  ctx.fillRect(wx + 10, wy + 10, ww, wh)
  bevel(ctx, wx, wy, ww, wh)

  // 제목 표시줄
  const tx = wx + 6
  const ty = wy + 6
  const tw = ww - 12
  const grad = ctx.createLinearGradient(tx, 0, tx + tw, 0)
  grad.addColorStop(0, WIN.navy)
  grad.addColorStop(1, '#1084d0')
  ctx.fillStyle = grad
  ctx.fillRect(tx, ty, tw, 52)
  drawSprite(ctx, RANKS[0], tx + 10, ty + 8, 3)
  text('내 인터넷 기록 - 기록 카드', tx + 56, ty + 27, `bold 28px ${fonts.sans}`, '#fff')
  ;['_', '□', '×'].forEach((mark, i) => {
    const bx = tx + tw - 150 + i * 46 + (i === 2 ? 6 : 0)
    bevel(ctx, bx, ty + 8, 40, 36, 2)
    text(mark, bx + 20, ty + 26, `bold 24px ${fonts.sans}`, '#000', 'center')
  })

  // 메뉴 표시줄
  const menu = ['파일(F)', '편집(E)', '보기(V)', '도움말(H)']
  let mx = tx + 10
  menu.forEach((item) => {
    text(item, mx, ty + 82, `24px ${fonts.sans}`)
    mx += ctx.measureText(item).width + 30
  })

  // 제목
  const cx = tx + 24
  text('404: INTERNET NOT FOUND', cx, ty + 135, `30px ${fonts.pixel}`, WIN.navy)
  text('사라진 인터넷 박물관', cx, ty + 185, `bold 56px ${fonts.sans}`)

  // 배지
  const badge = rank ?? RANKS[0]
  const px = 19
  const bs = badge.sprite.length * px
  inset(ctx, cx, ty + 240, bs + 36, bs + 36, WIN.light)
  drawSprite(ctx, badge, cx + 18, ty + 258, px, !rank)
  text(rank ? `${rank.level} ${rank.item}` : 'Lv.0', cx + (bs + 36) / 2, ty + 240 + bs + 66, `bold 28px ${fonts.sans}`, '#000', 'center')

  // 속성
  const fx = cx + bs + 70
  const fieldW = tx + tw - 24 - (fx + 170)
  let fy = ty + 262
  const field = (label: string, value: string) => {
    text(label, fx, fy + 26, `28px ${fonts.sans}`)
    inset(ctx, fx + 170, fy, fieldW, 52, WIN.white)
    text(value, fx + 186, fy + 27, `bold 28px ${fonts.sans}`)
    fy += 70
  }
  if (era) field('인터넷 시대:', era)
  field('모은 기록:', `${count} / ${total} 개`)
  text('달성률:', fx, fy + 50, `28px ${fonts.sans}`)
  text(`${percent}%`, fx + 170, fy + 48, `150px ${fonts.pixel}`, WIN.navy)

  // 진행 막대
  const py = ty + 580
  text(`아카이브 복원 중... ${percent}% 완료`, cx, py, `26px ${fonts.sans}`)
  const barX = cx
  const barW = tw - 48
  inset(ctx, barX, py + 24, barW, 56, WIN.white)
  const blocks = 24
  const gap = 5
  const bw = (barW - 14 - gap * (blocks - 1)) / blocks
  const filled = Math.round((percent / 100) * blocks)
  ctx.fillStyle = WIN.navy
  for (let i = 0; i < filled; i++) ctx.fillRect(barX + 7 + i * (bw + gap), py + 31, bw, 42)

  // 모은 배지 (그룹 상자)
  const gy = py + 110
  const gh = 118
  ctx.strokeStyle = WIN.shadow
  ctx.lineWidth = 2
  ctx.strokeRect(cx, gy, barW, gh)
  ctx.strokeStyle = WIN.white
  ctx.strokeRect(cx + 2, gy + 2, barW, gh)
  ctx.fillStyle = WIN.face
  ctx.fillRect(cx + 16, gy - 16, 150, 32)
  text('모은 배지', cx + 24, gy, `26px ${fonts.sans}`)
  const slot = (barW - 40) / RANKS.length
  RANKS.forEach((r, i) => {
    const sx = cx + 20 + i * slot + slot / 2
    drawSprite(ctx, r, sx - 30, gy + 18, 5, count < r.min)
    text(r.level, sx, gy + 98, `22px ${fonts.sans}`, count < r.min ? WIN.shadow : '#000', 'center')
  })

  // 하단: 주소 + 기본 버튼
  const by = wy + wh - 84
  text(`▶ ${host}`, cx, by + 34, `bold 26px ${fonts.sans}`, WIN.navy)
  const btnW = 300
  const btnX = tx + tw - 24 - btnW
  ctx.fillStyle = '#000'
  ctx.fillRect(btnX - 3, by - 3, btnW + 6, 70)
  bevel(ctx, btnX, by, btnW, 64)
  text('나도 접속해보기', btnX + btnW / 2, by + 33, `bold 30px ${fonts.sans}`, '#000', 'center')

  return new Promise<Blob>((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('toBlob failed'))), 'image/png'))
}


/**
 * '내 아카이브 ○% 달성 · 나의 인터넷 시대' 결과를 이미지 카드로 만들어 공유/저장한다.
 */
export function ShareCard({ count, total, period }: { count: number; total: number; period: MemoryPeriod | null }) {
  const [busy, setBusy] = useState(false)
  const [card, setCard] = useState<{ url: string; file: File } | null>(null)
  const [error, setError] = useState('')

  const make = async () => {
    setBusy(true)
    setError('')
    try {
      const blob = await drawCard({ count, total, period })
      if (card) URL.revokeObjectURL(card.url)
      setCard({ url: URL.createObjectURL(blob), file: new File([blob], 'internet-museum-record.png', { type: 'image/png' }) })
    } catch {
      setError('카드를 만들지 못했습니다. 다른 브라우저에서 시도해 주세요.')
    } finally {
      setBusy(false)
    }
  }

  const close = () => {
    if (card) URL.revokeObjectURL(card.url)
    setCard(null)
  }

  const share = async () => {
    if (!card) return
    // 링크를 공유한다: 받은 친구는 미리보기로 이 카드를 보고, 누르면 '나도 접속해보기' 페이지로 온다
    const url = shareUrl(count, period)
    const text = `사라진 인터넷 박물관에서 아카이브 ${total ? Math.round((count / total) * 100) : 0}% 달성! 너도 접속해봐 ▶`
    try {
      if (navigator.share) {
        await navigator.share({ title: '사라진 인터넷 박물관', text, url })
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`)
        setError('링크를 복사했어요! 카톡이나 SNS에 붙여 넣으면 이 카드가 미리보기로 보여요.')
      }
    } catch (error) {
      if ((error as Error)?.name === 'AbortError') return // 공유 창을 닫은 경우
      try {
        await navigator.clipboard.writeText(`${text} ${url}`)
        setError('링크를 복사했어요! 카톡이나 SNS에 붙여 넣으면 이 카드가 미리보기로 보여요.')
      } catch {
        setError(`이 주소를 복사해서 보내 주세요: ${url}`)
      }
    }
  }

  return (
    <div className="mt-3">
      {!card ? (
        <button
          type="button"
          onClick={make}
          disabled={busy}
          className="flex min-h-11 w-full items-center justify-center gap-2 border-2 border-warn/70 px-4 font-pixel text-xl text-warn hover:bg-warn hover:text-black disabled:opacity-50 sm:w-auto"
        >
          <Share2 className="h-4 w-4" aria-hidden="true" />
          {busy ? '카드 인쇄 중...' : '내 기록 카드 만들기'}
        </button>
      ) : (
        <div className="border-2 border-phosphor/50 bg-black p-3">
          <div className="flex items-center justify-between font-pixel text-lg text-phosphor/80">
            <span>MY_RECORD.PNG</span>
            <button type="button" onClick={close} className="grid h-8 w-8 place-items-center hover:text-warn" aria-label="카드 닫기">
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={card.url} alt={`내 기록 카드: 아카이브 ${count}/${total}`} className="mx-auto mt-2 w-full max-w-sm border border-phosphor/30" />
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <button type="button" onClick={share} className="flex min-h-11 items-center gap-2 border-2 border-warn px-4 font-pixel text-xl text-warn hover:bg-warn hover:text-black">
              <Share2 className="h-4 w-4" aria-hidden="true" />
              링크 공유하기
            </button>
            <a
              href={card.url}
              download="internet-museum-record.png"
              className="flex min-h-11 items-center gap-2 border-2 border-phosphor/60 px-4 font-pixel text-xl text-phosphor hover:bg-phosphor hover:text-black"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              이미지 저장
            </a>
          </div>
        </div>
      )}
      {error && <p className="mt-2 text-sm text-foreground/70">{error}</p>}
    </div>
  )
}
