'use client'

import { useState } from 'react'
import { Download, Share2, X } from 'lucide-react'
import { RANKS, rankFor } from '@/lib/data/ranks'
import { PERIODS } from '@/lib/data/routes'
import { SITE_URL } from '@/lib/site'
import type { MemoryPeriod } from '@/lib/stores'

const SIZE = 1080
const C = {
  bg: '#060706',
  crt: '#121513',
  phosphor: '#3dff7f',
  dim: 'rgba(61,255,127,.25)',
  aqua: '#3fd8d8',
  warn: '#ffd23f',
  text: '#cfe9d6',
  muted: 'rgba(207,233,214,.55)',
}

/** next/font가 붙인 실제 글꼴 이름을 CSS 변수에서 읽어 온다 */
function fontStack() {
  const style = getComputedStyle(document.documentElement)
  const pixel = style.getPropertyValue('--font-vt323').trim() || 'monospace'
  const mono = style.getPropertyValue('--font-nanum').trim() || 'monospace'
  return { pixel: `${pixel}, ${mono}, monospace`, mono: `${mono}, monospace` }
}

async function drawCard({ count, total, period }: { count: number; total: number; period: MemoryPeriod | null }) {
  const fonts = fontStack()
  await Promise.all([document.fonts.load(`40px ${fonts.pixel}`, 'A가'), document.fonts.load(`40px ${fonts.mono}`, 'A가')]).catch(() => {})

  const canvas = document.createElement('canvas')
  canvas.width = SIZE
  canvas.height = SIZE
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('canvas unsupported')

  const percent = total ? Math.round((count / total) * 100) : 0
  const rank = rankFor(count)
  const periodLabel = PERIODS.find((p) => p.id === period)
  const center = SIZE / 2

  // 바탕 + 격자
  ctx.fillStyle = C.bg
  ctx.fillRect(0, 0, SIZE, SIZE)
  ctx.strokeStyle = 'rgba(61,255,127,.05)'
  ctx.lineWidth = 1
  for (let i = 0; i <= SIZE; i += 40) {
    ctx.beginPath()
    ctx.moveTo(i, 0)
    ctx.lineTo(i, SIZE)
    ctx.moveTo(0, i)
    ctx.lineTo(SIZE, i)
    ctx.stroke()
  }

  // 창
  const pad = 70
  ctx.fillStyle = C.crt
  ctx.fillRect(pad, pad, SIZE - pad * 2, SIZE - pad * 2)
  ctx.strokeStyle = 'rgba(61,255,127,.55)'
  ctx.lineWidth = 4
  ctx.strokeRect(pad, pad, SIZE - pad * 2, SIZE - pad * 2)
  ctx.fillStyle = '#000'
  ctx.fillRect(pad + 2, pad + 2, SIZE - pad * 2 - 4, 56)
  ctx.fillStyle = 'rgba(61,255,127,.8)'
  ctx.font = `30px ${fonts.pixel}`
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'left'
  ctx.fillText('C:\\INTERNET\\MY_RECORD.TXT', pad + 24, pad + 31)
  ctx.textAlign = 'right'
  ctx.fillStyle = C.muted
  ctx.fillText('_ □ ×', SIZE - pad - 24, pad + 31)

  const glow = (color: string, blur: number) => {
    ctx.shadowColor = color
    ctx.shadowBlur = blur
  }
  const noGlow = () => {
    ctx.shadowBlur = 0
  }

  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'

  // 타이틀
  ctx.fillStyle = 'rgba(61,255,127,.6)'
  ctx.font = `30px ${fonts.pixel}`
  ctx.fillText('4 0 4 :   I N T E R N E T   N O T   F O U N D', center, 215)
  glow('rgba(61,255,127,.6)', 18)
  ctx.fillStyle = C.phosphor
  ctx.font = `bold 64px ${fonts.mono}`
  ctx.fillText('사라진 인터넷 박물관', center, 300)
  noGlow()

  // 나의 인터넷 시대
  ctx.fillStyle = C.muted
  ctx.font = `30px ${fonts.mono}`
  ctx.fillText('나의 인터넷 시대', center, 385)
  ctx.fillStyle = C.aqua
  ctx.font = `60px ${fonts.pixel}`
  ctx.fillText(periodLabel ? (periodLabel.id === 'unknown' ? '기억 안 남 ㅋㅋ' : periodLabel.label) : '?', center, 445)

  // 달성률
  glow('rgba(61,255,127,.7)', 24)
  ctx.fillStyle = C.phosphor
  ctx.font = `150px ${fonts.pixel}`
  ctx.fillText(`${percent}%`, center, 610)
  noGlow()
  ctx.fillStyle = C.text
  ctx.font = `36px ${fonts.mono}`
  ctx.fillText(`아카이브 ${percent}% 달성  ·  기록 ${count}/${total}`, center, 665)

  // 진행 막대 (█░ 블록)
  const blocks = 24
  const filled = Math.round((percent / 100) * blocks)
  const bw = 26
  const gap = 6
  const startX = center - (blocks * (bw + gap) - gap) / 2
  for (let i = 0; i < blocks; i++) {
    ctx.fillStyle = i < filled ? C.phosphor : C.dim
    ctx.fillRect(startX + i * (bw + gap), 700, bw, 34)
  }

  // 등급 배지
  const badgeY = 790
  const label = rank ? `${rank.level}  ${rank.name}` : 'Lv.0  접속 대기'
  ctx.font = `bold 44px ${fonts.mono}`
  const bwidth = ctx.measureText(label).width + 80
  ctx.save()
  ctx.translate(center, badgeY + 40)
  ctx.rotate(-0.03)
  ctx.fillStyle = '#000'
  ctx.fillRect(-bwidth / 2 + 6, -34, bwidth, 80)
  ctx.fillStyle = C.warn
  ctx.fillRect(-bwidth / 2, -40, bwidth, 80)
  ctx.fillStyle = '#000'
  ctx.textBaseline = 'middle'
  ctx.fillText(label, 0, 2)
  ctx.restore()

  // 모은 배지 줄
  ctx.textBaseline = 'alphabetic'
  ctx.font = `28px ${fonts.pixel}`
  const marks = RANKS.map((r) => (count >= r.min ? '★' : '☆')).join(' ')
  ctx.fillStyle = C.warn
  ctx.fillText(marks, center, 905)

  // 주소
  ctx.fillStyle = C.muted
  ctx.font = `30px ${fonts.pixel}`
  ctx.fillText(SITE_URL.replace(/^https?:\/\//, ''), center, 965)

  // 주사선
  ctx.fillStyle = 'rgba(0,0,0,.18)'
  for (let y = 0; y < SIZE; y += 4) ctx.fillRect(0, y, SIZE, 2)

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
    const text = `사라진 인터넷 박물관에서 아카이브 ${total ? Math.round((count / total) * 100) : 0}% 달성!`
    try {
      if (navigator.canShare?.({ files: [card.file] })) {
        await navigator.share({ files: [card.file], title: '사라진 인터넷 박물관', text: `${text} ${SITE_URL}` })
      } else if (navigator.share) {
        await navigator.share({ title: '사라진 인터넷 박물관', text, url: SITE_URL })
      } else {
        await navigator.clipboard.writeText(`${text} ${SITE_URL}`)
        setError('공유 기능이 없는 브라우저라 문구와 주소를 복사했어요. 이미지는 저장해서 올려 주세요.')
      }
    } catch {
      // 사용자가 공유 창을 닫은 경우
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
              공유하기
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
