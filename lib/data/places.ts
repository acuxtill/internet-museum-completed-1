export type BuildingShape = 'house' | 'tower' | 'shop' | 'arcade' | 'store' | 'tv' | 'antenna'

export type Place = {
  id: string
  label: string
  tagline: string
  years: string
  description: string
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
    href: '/pc-communication',
    archiveId: 'pc-communication',
    shape: 'antenna',
    accent: 'phosphor',
  },
]

export const PLACE_BY_HREF = Object.fromEntries(PLACES.map((place) => [place.href, place]))
