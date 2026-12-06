import type { Metadata } from 'next'
import { BrowserShell } from '@/components/browser-shell'

export const metadata: Metadata = { title: '개인정보처리방침 — 404: INTERNET NOT FOUND' }

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: '1. 방문 기록 수집 (Google 애널리틱스)',
    body: [
      'Google 애널리틱스로 방문 기록을 모읍니다.',
      '이 사이트는 Google LLC가 제공하는 Google 애널리틱스(Google 태그 관리자 포함)를 사용합니다. Google 애널리틱스는 쿠키를 이용해 방문한 페이지, 머문 시간, 브라우저·기기 종류, 대략적인 접속 지역 같은 정보를 모으며, 이름·연락처처럼 개인을 바로 알아볼 수 있는 정보는 모으지 않습니다.',
      '모은 정보는 방문 통계를 보고 사이트를 개선하는 데에만 씁니다. Google이 이 정보를 어떻게 처리하는지는 Google 개인정보처리방침(policies.google.com/privacy)과 "Google 파트너 사이트에서의 데이터 사용"(policies.google.com/technologies/partner-sites)에서 확인할 수 있습니다.',
      '수집을 원하지 않으면 브라우저에서 쿠키를 차단하거나 Google 애널리틱스 차단 부가기능(tools.google.com/dlpage/gaoptout)을 설치하면 됩니다.',
    ],
  },
  {
    title: '2. 광고 (Google 애드센스)',
    body: [
      '이 사이트는 Google 애드센스 광고를 게재할 수 있습니다. Google을 비롯한 제3자 광고 업체는 쿠키를 이용해 이 사이트나 다른 사이트 방문 기록을 바탕으로 광고를 보여줄 수 있습니다.',
      '맞춤 광고는 Google 광고 설정(adssettings.google.com)에서 끌 수 있습니다.',
    ],
  },
  {
    title: '3. Vercel Analytics',
    body: [
      '사이트 호스팅 업체인 Vercel의 Analytics로 페이지 조회 수를 셉니다. 쿠키를 쓰지 않으며 개인을 알아볼 수 있는 정보는 모으지 않습니다.',
    ],
  },
  {
    title: '4. 브라우저에 저장되는 정보',
    body: [
      '발견한 기록, 일촌 홈피 방명록, 채팅, 게임 점수, 픽셀 캐릭터, 설정 같은 체험 진행 상황은 방문자의 브라우저(localStorage)에만 저장되며 운영자 서버로 전송되지 않습니다. 브라우저의 사이트 데이터를 지우면 함께 삭제됩니다.',
      '이어하기 코드(SAVE CODE)는 진행 상황을 글자로 바꾼 것일 뿐 서버에 저장되지 않습니다.',
    ],
  },
  {
    title: '5. 모두의 방명록',
    body: [
      '하늘이 미니홈피의 "모두의 방명록"에 남긴 글은 다른 방문자에게도 보이도록 서버(Upstash Redis)에 저장됩니다. 저장하는 항목은 직접 입력한 닉네임과 내용, 작성 시각, 픽셀 캐릭터와 레벨 배지 번호입니다. 실명이나 연락처는 적지 마세요.',
      '연달아 글을 올리는 것을 막기 위해 접속 IP를 되돌릴 수 없는 해시 값으로 바꿔 20초 동안만 보관하고 자동으로 지웁니다. IP 주소 자체는 저장하지 않습니다.',
      '글은 최근 200개까지만 보관되며, 내가 쓴 글은 같은 브라우저에서 언제든 "삭제"로 지울 수 있습니다. 욕설·광고·개인정보가 담긴 글은 운영자가 알리지 않고 지울 수 있습니다.',
    ],
  },
  {
    title: '6. 변경 안내',
    body: ['이 방침이 바뀌면 이 페이지에 바로 반영합니다.', '시행일: 2026년 12월 6일'],
  },
]

export default function Page() {
  return (
    <BrowserShell title="개인정보처리방침">
      <article className="mx-auto max-w-3xl px-4 py-8 text-foreground/85 [overflow-wrap:anywhere] sm:px-6">
        <h1 className="font-pixel text-3xl text-phosphor">개인정보처리방침</h1>
        <p className="mt-3 leading-7">
          404: INTERNET NOT FOUND(이하 &quot;사이트&quot;)는 회원가입 없이 이용하는 사이트이며, 방문자의 이름·연락처 등 개인정보를 직접 받지 않습니다.
          다만 아래 도구를 통해 방문 정보가 수집될 수 있습니다.
        </p>
        {SECTIONS.map((section) => (
          <section key={section.title} className="mt-8">
            <h2 className="font-pixel text-2xl text-phosphor">{section.title}</h2>
            {section.body.map((line) => (
              <p key={line} className="mt-3 leading-7">
                {line}
              </p>
            ))}
          </section>
        ))}
      </article>
    </BrowserShell>
  )
}
