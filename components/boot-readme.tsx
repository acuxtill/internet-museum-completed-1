import Link from 'next/link'
import { ENDING_THRESHOLD, TOTAL_RECORDS } from '@/lib/data/archive'
import { PLACES } from '@/lib/data/places'

const ICONS: Record<string, string> = {
  homepage: '[HOME]',
  chat: '[CHAT]',
  blog: '[BLOG]',
  games: '[GAME]',
  music: '[MP3 ]',
  ucc: '[UCC ]',
  pc: '[BBS ]',
}

/**
 * 첫 페이지 부팅 화면 아래의 안내문.
 * 연출은 그대로 두고, 그 시절 PC의 README.TXT 창처럼 사이트 소개와 장소 설명을 실제 글로 싣는다.
 * (서버 컴포넌트라 검색 엔진·애드센스 심사에서도 본문이 그대로 보인다)
 */
export function BootReadme() {
  return (
    <section id="readme" aria-labelledby="readme-title" className="relative bg-black px-4 pb-16 pt-4 text-foreground/85">
      <div className="mx-auto max-w-3xl border-2 border-phosphor/40 bg-crt">
        <p className="flex items-center justify-between border-b-2 border-phosphor/30 bg-black px-3 py-1 font-pixel text-lg text-phosphor/80">
          <span>C:\INTERNET\README.TXT</span>
          <span aria-hidden="true" className="text-foreground/40">
            _ □ ×
          </span>
        </p>

        <article className="space-y-10 px-4 py-6 font-mono text-[15px] leading-7 [word-break:keep-all] sm:px-8 sm:py-8">
          <header>
            <p className="font-pixel text-lg tracking-[0.3em] text-phosphor/60">404: INTERNET NOT FOUND</p>
            <h2 id="readme-title" className="glow mt-1 font-pixel text-4xl leading-tight text-phosphor sm:text-5xl">
              사라진 인터넷 박물관
            </h2>
            <p className="mt-4">
              인터넷은 사라지지 않았지만, 우리가 사용하던 인터넷은 사라졌다. 이곳은 2000년대 한국 인터넷을 보는 것에서 그치지 않고
              직접 눌러 보고, 써 보고, 들어 보는 인터랙티브 박물관입니다. 미니홈피와 방명록, 채팅방, 일기 같던 블로그, 컴퓨터실의 플래시 게임,
              MP3 플레이어, 버퍼링을 기다리던 UCC, 그리고 파란 화면의 PC통신까지 일곱 곳을 밤하늘 아래 작은 마을로 옮겨 두었습니다.
            </p>
          </header>

          <section aria-labelledby="readme-guide">
            <h3 id="readme-guide" className="font-pixel text-2xl text-aqua">
              {'>'} 관람 안내
            </h3>
            <ol className="mt-3 list-none space-y-2">
              <li>
                <b className="font-pixel text-lg text-phosphor">1. 접속</b> — 옛날 PC처럼 BIOS 화면과 모뎀 접속이 진행됩니다. 한 번 본 다음부터는
                바로 마을로 들어갑니다.
              </li>
              <li>
                <b className="font-pixel text-lg text-phosphor">2. 인터넷 마을</b> — 처음 오면 친구 하늘이가 쪽지로 언제 인터넷을 시작했는지 묻습니다. 고른
                시절에 따라 일곱 장소를 도는 추천 순서가 정해집니다.
              </li>
              <li>
                <b className="font-pixel text-lg text-phosphor">3. 기록 모으기</b> — 각 장소에서 무언가를 해 보면 숨겨진 기록이 하나씩 발견됩니다. 모두{' '}
                {TOTAL_RECORDS}개입니다.
              </li>
              <li>
                <b className="font-pixel text-lg text-phosphor">4. 마지막 신호</b> — 기록을 {ENDING_THRESHOLD}개 이상 모으면 마지막 신호(SIGNAL LOST)가
                열리고, 지금의 인터넷으로 돌아옵니다.
              </li>
            </ol>
          </section>

          <section aria-labelledby="readme-places">
            <h3 id="readme-places" className="font-pixel text-2xl text-aqua">
              {'>'} 마을의 일곱 장소
            </h3>
            <ul className="mt-3 space-y-6">
              {PLACES.map((place) => (
                <li key={place.id}>
                  <h4 className="flex flex-wrap items-baseline gap-x-3 font-pixel text-xl leading-tight">
                    <span aria-hidden="true" className="text-foreground/40">
                      {ICONS[place.id]}
                    </span>
                    <Link href={place.href} className="text-phosphor underline-offset-4 hover:underline">
                      {place.label}
                    </Link>
                    <span className="text-lg text-foreground/50">{place.years}</span>
                  </h4>
                  <p className="mt-1 text-foreground/60">{`"${place.tagline}" — ${place.description}`}</p>
                  <p className="mt-1">{place.story}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="readme-more">
            <h3 id="readme-more" className="font-pixel text-2xl text-aqua">
              {'>'} 그 밖의 전시실
            </h3>
            <ul className="mt-3 space-y-1">
              <li>
                <Link href="/archive" className="font-pixel text-lg text-phosphor hover:underline">
                  YOUR ARCHIVE
                </Link>{' '}
                — 지금까지 발견한 기록과 진행률을 모아 보는 보관함. 아직 못 찾은 기록에는 힌트가 붙어 있습니다.
              </li>
              <li>
                <Link href="/timeline" className="font-pixel text-lg text-phosphor hover:underline">
                  INTERNET TIMELINE
                </Link>{' '}
                — 모뎀의 시대부터 미니홈피와 블로그, 그 이후까지 한국 인터넷의 흐름.
              </li>
              <li>
                <Link href="/memory" className="font-pixel text-lg text-phosphor hover:underline">
                  MEMORY PROFILE
                </Link>{' '}
                — 처음 인터넷을 쓴 시기를 고르면 추천 관람 순서를 만들어 줍니다.
              </li>
            </ul>
          </section>

          <section aria-labelledby="readme-privacy">
            <h3 id="readme-privacy" className="font-pixel text-2xl text-aqua">
              {'>'} 내 기록은 어디에?
            </h3>
            <p className="mt-3">
              미니홈피 방명록, 채팅, 댓글, 게임 점수, 발견한 기록은 내 브라우저(localStorage)에만 저장됩니다. 마을 화면의 &quot;모두의 방명록&quot;에 남긴 글만
              다른 방문자에게도 보이도록 서버에 저장됩니다. 다른 기기에서 이어 하려면 YOUR ARCHIVE의 이어하기 코드(SAVE CODE)를 쓰세요. 자세한 내용은{' '}
              <Link href="/privacy" className="text-phosphor underline underline-offset-4">
                개인정보처리방침
              </Link>
              을 참고하세요.
            </p>
          </section>

          <p className="border-t border-dashed border-phosphor/30 pt-6 text-center font-pixel text-xl">
            <Link href="/village" className="text-phosphor hover:underline">
              {'[ 인터넷 마을로 바로 가기 ]'}
            </Link>
          </p>
        </article>
      </div>
    </section>
  )
}
