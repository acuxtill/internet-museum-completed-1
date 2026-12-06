import type { Metadata } from 'next'
import Link from 'next/link'
import { PixelBadge } from '@/components/pixel-badge'
import { RANKS, rankFor } from '@/lib/data/ranks'
import { parseShare, periodText, shareQuery } from '@/lib/share'
import { SITE_DESCRIPTION } from '@/lib/site'

type Props = { searchParams: Promise<{ c?: string | string[]; p?: string | string[] }> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const result = parseShare(await searchParams)
  const title = `아카이브 ${result.percent}% 달성! — 사라진 인터넷 박물관`
  const description = `${periodText(result.period) ? `나의 인터넷 시대 ${periodText(result.period)} · ` : ''}기록 ${result.count}/${result.total}. 2000년대 인터넷, 나도 접속해보기 ▶`
  const image = { url: `/share/og?${shareQuery(result.count, result.period)}`, width: 1200, height: 630, alt: title }
  return {
    title,
    description,
    // 친구에게 보내는 결과 페이지라 검색 결과에는 올리지 않는다
    robots: { index: false, follow: true },
    openGraph: { title, description, images: [image], type: 'website', siteName: '사라진 인터넷 박물관' },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  }
}

/** 공유 링크를 받은 친구가 처음 보는 페이지: 친구의 기록 카드 + "나도 접속해보기" */
export default async function SharePage({ searchParams }: Props) {
  const { count, total, percent, period } = parseShare(await searchParams)
  const rank = rankFor(count)
  const era = periodText(period)
  const blocks = 20
  const filled = Math.round((percent / 100) * blocks)

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center bg-black bg-grid px-4 py-10 text-foreground/85">
      <div className="noise pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden="true" />

      <p className="relative font-pixel text-lg tracking-[0.3em] text-phosphor/70">{'>> 쪽지가 도착했습니다'}</p>

      <article className="relative mt-4 w-full max-w-xl border-2 border-phosphor/50 bg-crt">
        <p className="flex items-center justify-between border-b-2 border-phosphor/30 bg-black px-3 py-1 font-pixel text-lg text-phosphor/80">
          <span>C:\INTERNET\MY_RECORD.TXT</span>
          <span aria-hidden="true" className="text-foreground/40">
            _ □ ×
          </span>
        </p>

        <div className="px-5 py-6 text-center sm:px-8">
          <p className="font-pixel text-base tracking-[0.3em] text-phosphor/60">404: INTERNET NOT FOUND</p>
          <h1 className="glow mt-1 font-pixel text-3xl text-phosphor [word-break:keep-all] sm:text-5xl">친구의 인터넷 기록</h1>

          <div className="mt-6 flex items-center justify-center gap-5">
            <div className="flex flex-col items-center gap-1">
              <div className="border-2 border-warn/60 bg-[#2a322c] p-3">
                {rank ? <PixelBadge rank={rank} className="float-y h-20 w-20" /> : <PixelBadge rank={RANKS[0]} locked className="h-20 w-20" />}
              </div>
              <span className="font-pixel text-2xl text-warn">{rank ? rank.level : 'Lv.0'}</span>
            </div>
            <div className="text-left">
              {era && (
                <p className="text-sm text-foreground/60">
                  나의 인터넷 시대 <span className="block font-pixel text-3xl text-aqua">{era}</span>
                </p>
              )}
              <p className="glow mt-1 font-pixel text-6xl leading-none text-phosphor">{percent}%</p>
              <p className="text-sm text-foreground/80 [word-break:keep-all]">
                아카이브 달성 · 기록 {count}/{total}
              </p>
            </div>
          </div>

          <p aria-hidden="true" className="mt-4 font-pixel text-2xl tracking-tighter text-phosphor">
            {'█'.repeat(filled)}
            <span className="text-phosphor/25">{'░'.repeat(blocks - filled)}</span>
          </p>
          <ul className="mt-3 flex justify-center gap-2" aria-label="모은 배지">
            {RANKS.map((r) => (
              <li key={r.level}>
                <PixelBadge rank={r} locked={count < r.min} className="h-8 w-8" />
              </li>
            ))}
          </ul>

          <p className="mx-auto mt-6 max-w-sm text-sm leading-6 [word-break:keep-all]">
            미니홈피, 채팅방, 플래시 게임, MP3, PC통신까지. 2000년대 인터넷이 밤하늘 아래 작은 마을로 남아 있어요. 기록을 모으고 배지를 받아 보세요.
          </p>

          <Link
            href="/"
            className="mt-6 inline-block min-h-14 whitespace-nowrap border-2 border-phosphor px-5 py-3 font-pixel text-2xl tracking-[0.1em] text-phosphor hover:bg-phosphor hover:text-black sm:px-8 sm:text-3xl sm:tracking-[0.15em]"
          >
            [ 나도 접속해보기 ]
          </Link>
        </div>
      </article>

      <p className="relative mt-6 max-w-xl text-center text-xs text-foreground/40">{SITE_DESCRIPTION}</p>
    </main>
  )
}
