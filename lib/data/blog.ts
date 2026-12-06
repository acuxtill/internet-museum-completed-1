import type { BlogComment } from '@/lib/stores'

export type BlogPost = {
  slug: string
  date: string
  title: string
  weather: string
  mood: string
  category: string
  views: number
  body: string[]
  tags: string[]
  comments: BlogComment[]
}

export const BLOG = {
  title: '하늘이의 비밀 일기장',
  subtitle: '오늘도 맑음... 가끔 흐림',
  owner: 'sky_blue',
  categories: ['전체보기', '일상다반사', '학교생활', '음악♪', '끄적끄적'],
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'school-day',
    date: '2005.04.17',
    title: '오늘 학교에서 있었던 일',
    weather: '맑음',
    mood: '(^-^)v',
    category: '학교생활',
    views: 38,
    body: [
      '오늘 체육시간에 피구했는데 우리 반이 이겼다!! 나는 처음에 바로 맞아서 밖에서 응원만 했지만 ㅋㅋ',
      '점심에는 매점에서 피자빵이랑 바나나우유를 먹었다. 줄이 너무 길어서 5교시 종 치기 직전에 겨우 샀음 -_-;',
      '집에 오자마자 컴퓨터 켜고 버디버디 접속! 영희가 홈피 스킨 바꿨다고 해서 구경 갔는데 완전 이쁘다... 나도 도토리 모아야지.',
      '내일은 수학 수행평가... 열공 모드 돌입 ㅠㅠ',
    ],
    tags: ['학교', '피구', '매점', '버디버디'],
    comments: [
      { id: 'b1-1', name: '영희', text: '내 스킨 이쁘지?? ㅋㅋ 너도 바꿔~', createdAt: '2005-04-17T21:10:00' },
      { id: 'b1-2', name: '철수', text: '피구 내가 다 맞혔는데 왜 내 얘기는 없냐', createdAt: '2005-04-17T22:41:00' },
    ],
  },
  {
    slug: 'exam-over',
    date: '2005.05.03',
    title: '시험 끝났다!!!',
    weather: '화창',
    mood: '\\(^o^)/',
    category: '일상다반사',
    views: 52,
    body: [
      '드디어 중간고사 끝!!!!!!! 해방이다~~~~',
      '마지막 과목 사회였는데 공부 안 한 데서만 나왔다... 지못미 내 성적 ㅠㅠ',
      '끝나자마자 애들이랑 PC방 가서 2시간 동안 카트 했다. 철수가 맨날 꼴찌라 너무 웃겼음 ㅋㅋㅋ',
      '오늘 밤은 아무것도 안 하고 플래시 게임이랑 MP3 정리만 할 거다. 다음 시험까지 아무것도 생각 안 할래!',
    ],
    tags: ['중간고사', 'PC방', '해방'],
    comments: [
      { id: 'b2-1', name: '철수', text: '카트는 연습 안 해서 그런 거임 -_-', createdAt: '2005-05-03T19:02:00' },
      { id: 'b2-2', name: '민수', text: 'ㅋㅋㅋ 다음엔 스타 ㄱ?', createdAt: '2005-05-03T20:15:00' },
      { id: 'b2-3', name: '지나가는사람', text: '시험 끝난 거 축하드려요 ^^', createdAt: '2005-05-04T09:30:00' },
    ],
  },
  {
    slug: 'rainy-day',
    date: '2005.06.21',
    title: '비 오는 날',
    weather: '비',
    mood: '(-_-)',
    category: '끄적끄적',
    views: 27,
    body: [
      '하루 종일 비가 왔다. 우산을 안 가져가서 편의점 앞에서 30분이나 기다렸다.',
      '이런 날엔 홈피 BGM을 슬픈 노래로 바꾸고 싶어진다. 도토리 5개만 있으면 되는데...',
      '창밖으로 빗소리 들으면서 MP3 랜덤 재생. 이상하게 오늘따라 노래 가사가 다 내 얘기 같다.',
      '...감성 폭발한 밤이니까 이 글은 내일 아침에 지울지도 모르겠다 ㅋㅋ',
    ],
    tags: ['비', '감성', 'BGM', '새벽감성'],
    comments: [{ id: 'b3-1', name: '★별★', text: '나도 오늘 우산 없었음 ㅠㅠ 안습', createdAt: '2005-06-21T23:48:00' }],
  },
  {
    slug: 'summer-vacation',
    date: '2005.07.09',
    title: '여름방학 시작',
    weather: '더움',
    mood: '(*^^*)',
    category: '일상다반사',
    views: 64,
    body: [
      '여름방학 시작!!! 방학식 끝나고 바로 친구들이랑 떡볶이 먹으러 갔다.',
      '방학 계획: 1. 늦잠 자기 2. 홈피 꾸미기 3. 타자 연습해서 500타 넘기기 4. (가능하면) 공부...',
      '엄마가 컴퓨터는 하루 2시간만 하라고 하셨다. 전화 요금 많이 나온다고 ㅠㅠ 그래도 밤 11시 이후엔 정액제니까 괜찮음 ㅋㅋ',
      '이번 방학엔 꼭 블로그 매일 쓸 거다. 아마도. 아마...',
    ],
    tags: ['여름방학', '방학계획', '떡볶이'],
    comments: [
      { id: 'b4-1', name: '영희', text: '3번 같이 하자!! 타자연습 대결 ㄱㄱ', createdAt: '2005-07-09T18:20:00' },
      { id: 'b4-2', name: '민수', text: '4번은 안 할 거잖아 ㅋㅋㅋ', createdAt: '2005-07-09T19:05:00' },
    ],
  },
]

export const getPost = (slug: string) => BLOG_POSTS.find((post) => post.slug === slug)
