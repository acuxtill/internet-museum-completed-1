export type BuildingShape = 'house' | 'tower' | 'shop' | 'arcade' | 'store' | 'tv' | 'antenna'

export type Place = {
  id: string
  label: string
  tagline: string
  years: string
  description: string
/** 첫 페이지 README에 싣는 소개 글: 그 시절 이야기 + 여기서 해 볼 수 있는 것 */  story: string
  href: string
  archiveId: string
  shape: BuildingShape
  accent: 'phosphor' | 'aqua' | 'warn' | 'error' | 'win-light'
}

export const PLACES: Place[] = [
  {
    id: 'homepage',
    label: 'PERSONAL HOMEPAGE',
    tagline: '나만의 인터넷 공간',
    years: '2001 — 2007',
    description: '방문자 수, 방명록, 사진첩, 그리고 BGM.',
    story:
      '나모 웹에디터와 반짝이 GIF로 꾸미던 나만의 인터넷 공간. 오늘 방문자 수 하나에 기분이 오르내리고, 친구가 남긴 "ㅎㅇ 퍼가요~" 한 줄이 반가웠다. 미니홈피를 구경하고 사진첩과 오늘의 기분을 넘겨 보고, 방명록을 남기거나 일촌 홈피로 파도타기를 떠나 보자. 들어가자마자 흘러나오는 BGM도 그대로다.',
    href: '/homepage',
    archiveId: 'personal-homepage',
    shape: 'house',
    accent: 'warn',
  },
  {
    id: 'chat',
    label: 'CHAT ROOM',
    tagline: '님들 뭐함?',
    years: '1999 — 2006',
    description: '모르는 사람과 밤새 떠들던 채팅방.',
    story:
      '"님들 뭐함?" 방제 하나 걸어 두면 처음 보는 사람들과 밤새 떠들 수 있었다. 닉네임을 정하고 자유 채팅방에 들어가면 그 시절 말투로 떠드는 접속자들이 맞아 준다. 밑줄 친 인터넷 용어를 누르면 무슨 뜻이었는지도 알려 준다.',
    href: '/chat',
    archiveId: 'chat-room',
    shape: 'tower',
    accent: 'phosphor',
  },
  {
    id: 'blog',
    label: 'BLOG',
    tagline: '오늘의 날씨: 맑음',
    years: '2003 — 2009',
    description: '일기장처럼 쓰던 초기 블로그.',
    story:
      '오늘의 날씨와 기분을 적고, 아무도 안 볼 것 같은 일기를 공개로 올리던 초기 블로그. "하늘이의 비밀 일기장"에 남은 학교 이야기, 시험 끝난 날, 비 오는 날과 여름방학 일기를 읽고 댓글을 달아 보자.',
    href: '/blog',
    archiveId: 'blog',
    shape: 'shop',
    accent: 'aqua',
  },
  {
    id: 'games',
    label: 'GAME ZONE',
    tagline: '컴퓨터실의 비밀',
    years: '2000 — 2010',
    description: '플래시 게임과 타자 연습.',
    story:
      '컴퓨터실 선생님 몰래 켜던 플래시 게임과 손가락이 아프도록 하던 타자 연습. 타자 게임, 인터넷 상식 퀴즈, 두더지 잡기, 지뢰찾기, 같은 그림 찾기, 사천성까지 한 판씩 끝까지 해 보면 기록이 남는다.',
    href: '/games',
    archiveId: 'game-zone',
    shape: 'arcade',
    accent: 'error',
  },
  {
    id: 'music',
    label: 'MUSIC',
    tagline: '128MB의 행복',
    years: '2002 — 2009',
    description: 'MP3 플레이어와 홈피 BGM.',
    story:
      '128MB에 노래 서른 곡을 골라 담던 MP3 플레이어. 브라우저에서 직접 만들어 내는 칩튠 BGM을 재생하고, 스펙트럼이 춤추는 걸 보며 다음 곡으로 넘겨 보자.',
    href: '/music',
    archiveId: 'mp3-player',
    shape: 'store',
    accent: 'win-light',
  },
  {
    id: 'ucc',
    label: 'UCC',
    tagline: '240p의 전성기',
    years: '2005 — 2010',
    description: '버퍼링을 기다리던 초기 동영상.',
    story:
      '240p 화질에도 버퍼링 바가 차오르길 숨죽여 기다리던 UCC 전성기. 키보드 밟는 고양이, 컴퓨터실 몰래카메라, 우리 반 장기자랑 영상을 재생하고, 마음에 들면 추천을 눌러 보자.',
    href: '/ucc',
    archiveId: 'ucc',
    shape: 'tv',
    accent: 'aqua',
  },
  {
    id: 'pc',
    label: 'PC COMMUNICATION',
    tagline: '삐- 지지직- 접속',
    years: '1994 — 2002',
    description: '파란 화면 위의 텍스트 커뮤니티.',
    story:
      '삐- 지지직- 모뎀 소리 끝에 열리던 파란 화면. 마우스 없이 번호와 명령어만으로 게시판, 동호회, 자료실을 오가던 PC통신 시절을 그대로 옮겨 왔다. 전화 요금이 무서워 급히 글만 읽고 나가던 기억이 있다면 반가울 것이다.',
    href: '/pc-communication',
    archiveId: 'pc-communication',
    shape: 'antenna',
    accent: 'phosphor',
  },
]

export const PLACE_BY_HREF = Object.fromEntries(PLACES.map((place) => [place.href, place]))
