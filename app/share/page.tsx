import type { Metadata } from 'next'
import Link from 'next/link'
import { PixelBadge } from '@/components/pixel-badge'
import { WinClock } from '@/components/win-clock'
import { RANKS, rankFor } from '@/lib/data/ranks'
import { parseShare, periodText, shareQuery } from '@/lib/share'

type Props = { searchParams: Promise<{ c?: string | string[]; p?: string | string[] }> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const result = parseShare(await searchParams)
  const title = `아카이브 ${result.percent}% 달성! — 사라진 인터넷 박물관`
  const description = `${periodText(result.period) ? `나의 인터넷 시대 ${periodText(result.period)} · ` : ''}기록 ${result.count}/${result.total}. 2000년대 인터넷, 나도 접속해보기 ▶`
  // v: 미리보기 디자인이 바뀌면 올려서 카톡 등의 캐시를 새로 받게 한다
  const image = { url: `/share/og?${shareQuery(result.count, result.period)}&v=2`, width: 1200, height: 630, alt: title }
  return {
    title,
    description,
    // 친구에게 보내는 결과 페이지라 검색 결과에는 올리지 않는다
    robots: { index: false, follow: true },
    openGraph: { title, description, images: [image], type: 'website', siteName: '사라진 인터넷 박물관' },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  }
}

/** 그 시절 PC의 굴림체 */
const GULIM = "[font-family:Gulim,'굴림',Dotum,'돋움','Apple_SD_Gothic_Neo',sans-serif]"

function TitleButton({ label }: { label: string }) {
  return (
    <span aria-hidden="true" className="win-bevel grid h-[18px] w-5 place-items-center bg-win text-[11px] font-bold leading-none text-black">
      {label}
    </span>
  )
}

/** 공유 링크를 받은 친구가 처음 보는 페이지: 그 시절 PC 바탕화면에 뜬 친구의 기록 창 + "나도 접속해보기" */
export default async function SharePage({ searchParams }: Props) {
  const { count, total, percent, period } = parseShare(await searchParams)
  const rank = rankFor(count)
  const era = periodText(period)
  const blocks = 18
  const filled = Math.round((percent / 100) * blocks)

  return (
    <main className={`relative min-h-dvh overflow-hidden bg-[#008080] pb-14 text-black ${GULIM}`}>
      {/* 바탕화면 아이콘 */}
      <ul className="absolute left-3 top-4 hidden flex-col gap-5 sm:flex" aria-label="바탕화면">
        {[
          { label: '인터넷 박물관', href: '/', rank: RANKS[2] },
          { label: '내 기록.txt', href: '/archive', rank: RANKS[0] },
        ].map((icon) => (
          <li key={icon.label}>
            <Link href={icon.href} className="group flex w-20 flex-col items-center gap-1 text-center text-[12px] text-white outline-none">
              <PixelBadge rank={icon.rank} className="h-10 w-10" title={icon.label} />
              <span className="px-0.5 [text-shadow:1px_1px_0_#000] group-hover:bg-[#000080] group-focus-visible:bg-[#000080] group-focus-visible:outline-dotted group-focus-visible:outline-1">
                {icon.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="flex min-h-[calc(100dvh-3.5rem)] items-center justify-center px-3 py-8">
        <article className="win-bevel w-full max-w-lg bg-win p-[3px] shadow-[6px_6px_0_rgba(0,0,0,.35)]">
          {/* 제목 표시줄 */}
          <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#000080] to-[#1084d0] px-1.5 py-[3px] text-white">
            <p className="flex min-w-0 items-center gap-1.5 text-[13px] font-bold">
              <PixelBadge rank={RANKS[0]} className="h-4 w-4 shrink-0" />
              <span className="truncate">친구의 인터넷 기록 - 기록 카드</span>
            </p>
            <span className="flex shrink-0 gap-0.5">
              <TitleButton label="_" />
              <TitleButton label="□" />
              <span className="ml-0.5">
                <TitleButton label="×" />
              </span>
            </span>
          </div>

          {/* 메뉴 표시줄 */}
          <p aria-hidden="true" className="flex gap-3 px-1.5 py-0.5 text-[13px]">
            <span>
              파일(<u>F</u>)
            </span>
            <span>
              편집(<u>E</u>)
            </span>
            <span>
              보기(<u>V</u>)
            </span>
            <span>
              도움말(<u>H</u>)
            </span>
          </p>

          <div className="space-y-3 p-3 pt-1">
            <h1 className="text-[15px] font-bold [word-break:keep-all]">
              쪽지가 도착했습니다: 친구가 사라진 인터넷 박물관에 다녀왔어요!
            </h1>

            <div className="flex gap-3">
              {/* 배지 */}
              <div className="flex shrink-0 flex-col items-center gap-1">
                <div className="win-inset bg-[#dfdfdf] p-2">
                  {rank ? <PixelBadge rank={rank} className="h-20 w-20 sm:h-24 sm:w-24" /> : <PixelBadge rank={RANKS[0]} locked className="h-20 w-20 sm:h-24 sm:w-24" />}
                </div>
                <span className="text-[13px] font-bold">{rank ? `${rank.level} ${rank.item}` : 'Lv.0'}</span>
              </div>

              {/* 속성 */}
              <dl className="grid min-w-0 flex-1 grid-cols-[auto_1fr] content-start items-center gap-x-2 gap-y-1.5 text-[13px]">
                {era && (
                  <>
                    <dt className="whitespace-nowrap">인터넷 시대:</dt>
                    <dd className="win-inset truncate bg-white px-1.5 py-0.5 font-bold">{era}</dd>
                  </>
                )}
                <dt className="whitespace-nowrap">모은 기록:</dt>
                <dd className="win-inset bg-white px-1.5 py-0.5">
                  {count} / {total} 개
                </dd>
                <dt className="whitespace-nowrap">달성률:</dt>
                <dd className="font-pixel text-5xl leading-none text-[#000080]">{percent}%</dd>
              </dl>
            </div>

            {/* 그 시절 진행 막대 */}
            <div>
              <p className="text-[13px]">아카이브 복원 중... {percent}% 완료</p>
              <div className="win-inset mt-1 flex h-6 gap-[2px] bg-white p-[3px]" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-label="아카이브 달성률">
                {Array.from({ length: blocks }, (_, i) => (
                  <span key={i} className={i < filled ? 'block flex-1 bg-[#000080]' : 'block flex-1'} />
                ))}
              </div>
            </div>

            {/* 모은 배지 */}
            <fieldset className="border border-[#808080] px-2 pb-2 pt-1 shadow-[1px_1px_0_#fff,inset_1px_1px_0_#fff]">
              <legend className="px-1 text-[13px]">모은 배지</legend>
              <ul className="flex flex-wrap justify-between gap-1">
                {RANKS.map((r) => (
                  <li key={r.level} className="flex flex-col items-center text-[11px]">
                    <PixelBadge rank={r} locked={count < r.min} className="h-9 w-9" />
                    <span className={count < r.min ? 'text-[#808080]' : ''}>{r.level}</span>
                  </li>
                ))}
              </ul>
            </fieldset>

            <p className="text-[13px] leading-5 [word-break:keep-all]">
              미니홈피, 채팅방, 플래시 게임, MP3, PC통신까지. 2000년대 인터넷이 밤하늘 아래 작은 마을로 남아 있어요. 기록을 모으고 배지를 받아 보세요.
            </p>

            <div className="flex justify-end gap-2 pt-1">
              <Link
                href="/"
                className="win-bevel min-h-10 bg-win px-4 text-[14px] font-bold leading-10 outline outline-1 outline-black active:win-inset focus-visible:outline-dotted"
              >
                나도 접속해보기
              </Link>
              <Link href="/village" className="win-bevel min-h-10 bg-win px-4 text-[14px] leading-10 active:win-inset">
                마을 구경
              </Link>
            </div>
          </div>
        </article>
      </div>

      {/* 작업 표시줄 */}
      <footer className="fixed inset-x-0 bottom-0 flex h-11 items-center gap-1.5 border-t-2 border-white bg-win px-1 text-[13px]">
        <Link href="/" className="win-bevel flex h-8 items-center gap-1.5 bg-win px-2 font-bold active:win-inset">
          <PixelBadge rank={RANKS[0]} className="h-5 w-5" />
          시작
        </Link>
        <span className="win-inset flex h-8 min-w-0 flex-1 items-center gap-1.5 bg-[#dfdfdf] px-2 font-bold sm:max-w-56 sm:flex-none">
          <PixelBadge rank={RANKS[0]} className="h-4 w-4 shrink-0" />
          <span className="truncate">친구의 인터넷 기록</span>
        </span>
        <span className="win-inset ml-auto flex h-8 shrink-0 items-center px-2">
          <WinClock />
        </span>
      </footer>
    </main>
  )
}
