import type { GuestbookEntry } from '@/lib/stores'

/* ------------------------------------------------------------------ */
/* 공통 타입                                                           */
/* ------------------------------------------------------------------ */

export type OwnerId = 'haneul' | 'yeonghee' | 'cheolsu' | 'minsu' | 'jieun'

export type PhotoScene =
  | 'noraebang'
  | 'tteokbokki'
  | 'sportsday'
  | 'bus'
  | 'sticker'
  | 'birthday'
  | 'snow'
  | 'campfire'
  | 'patbingsu'
  | 'pcgame'
  | 'soccer'
  | 'ramen'
  | 'campus'
  | 'library'

export type Photo = {
  id: string
  folder: string
  title: string
  date: string
  alt: string
  caption: string
  comments: { name: string; text: string }[]
  /**
   * public/images 안의 이미지 경로. 있으면 이 이미지를 보여주고,
   * 없으면 scene(코드로 그린 폰카 사진)을 보여준다.
   * → 직접 만든 이미지로 바꾸고 싶으면 src만 추가하면 됨.
   */
  src?: string
  scene?: PhotoScene
}

/**
 * 일촌 파도타기 목록: [일촌명, 이름, 이동할 홈피]
 * - OwnerId: 그 사람 홈피로 이동
 * - 'locked': 일촌 공개라 못 들어감
 * - null: 홈피가 없음(탈퇴/공사중)
 */
export type Friend = [relation: string, name: string, target: OwnerId | 'locked' | null]

export type Homepage = {
  id: OwnerId
  title: string
  name: string
  gender: '♀' | '♂'
  birthday: string
  since: string
  intro: string
  /** 프로필 사진: 이미지 경로 또는 코드로 그린 초상 */
  avatar: { src: string } | { portrait: 'yeonghee' | 'cheolsu' | 'minsu' | 'jieun' }
  /** 주인이 정해둔 오늘의 기분 (하늘이 홈피는 방문자가 바꿀 수 있음) */
  mood: string
  bgm: number
  today: number
  total: number
  theme: { bg: string; dot: string; frame: string; border: string; accent: string; tab: string; tabHover: string }
  qnaTitle: string
  qna: [string, string][]
  friends: Friend[]
  ilchon: { name: string; relation: string; text: string; date: string }[]
  updates: { board: string; title: string; date: string }[]
  photos: Photo[]
  guestbook: GuestbookEntry[]
}

export const MOODS = [
  { id: 'happy', label: '행복', face: '☺' },
  { id: 'love', label: '설렘', face: '♡' },
  { id: 'miss', label: '그리움', face: '…' },
  { id: 'sad', label: '우울', face: '☂' },
  { id: 'sleepy', label: '피곤', face: 'zZ' },
  { id: 'bored', label: '심심', face: 'ㆀ' },
  { id: 'angry', label: '짜증', face: 'ㅡㅡ' },
]

const DEFAULT_THEME = {
  bg: '#e4e9ee',
  dot: '#cdd6de',
  frame: '#d3dce4',
  border: '#aab6c1',
  accent: '#3d6a8f',
  tab: '#5c95c4',
  tabHover: '#4f87b5',
}

/* ------------------------------------------------------------------ */
/* 하늘이 (메인)                                                        */
/* ------------------------------------------------------------------ */

const haneul: Homepage = {
  id: 'haneul',
  title: 'ⓢⓚⓨ 。 비가 오면 생각나는..',
  name: '김하늘',
  gender: '♀',
  birthday: '1989.07.21',
  since: '2003.03.14',
  intro: '말하지 않아도\n알아주길 바랐던 건\n내 욕심이었나봐..\n\n그래도 오늘은\n조금 괜찮아 :)',
  avatar: { src: '/images/profile.png' },
  mood: 'happy',
  bgm: 3,
  today: 6,
  total: 1237,
  theme: DEFAULT_THEME,
  qnaTitle: '하늘이에 대한 10문 10답',
  qna: [
    ['이름', '김하늘'],
    ['생일', '7월 21일.. 여름방학이라 친구들한테 축하를 못 받음 ㅠ'],
    ['혈액형', 'A형. 소심한 거 맞음'],
    ['학교', '푸른중 2-3'],
    ['좋아하는 것', '비 오는 날 / 학교 앞 떡볶이 / mp3 / 스티커사진 / 밤에 문자하기'],
    ['싫어하는 것', '수학.. 그리고 말 바꾸는 사람'],
    ['요즘 듣는 노래', '발라드면 다 좋음. 가사가 다 내 얘기 같아서'],
    ['보물 1호', '영희랑 찍은 스티커사진 (지갑 속에 있음)'],
    ['장래희망', '라디오 DJ? 아직 모르겠다'],
    ['하고 싶은 말', '일촌은 아는 사람만 받아요.\n사진 퍼가실 땐 말 남겨주세요.'],
  ],
  friends: [
    ['단짝', '이영희', 'yeonghee'],
    ['뒷자리 웬수', '박철수', 'cheolsu'],
    ['초딩동창', '정민수', 'minsu'],
    ['학원메이트', '최수진', 'locked'],
    ['사촌언니', '이지은', 'jieun'],
  ],
  ilchon: [
    { name: '이영희', relation: '단짝', text: '하늘아 우리 고딩 돼도 꼭 같은 반 하자.. 사랑해 기집애야', date: '2004.12.06' },
    { name: '박철수', relation: '뒷자리 웬수', text: '내일 수학 숙제 좀 보여줘라 떡볶이 쏜다', date: '2004.12.03' },
    { name: '최수진', relation: '학원메이트', text: 'bgm 너무 좋다.. 나도 이걸로 바꿀까', date: '2004.11.28' },
    { name: '정민수', relation: '초딩동창', text: 'ㅋㅋ 사진 잘 보고 간다. 근데 각도 사기 아님?', date: '2004.11.20' },
    { name: '이지은', relation: '사촌언니', text: '우리 하늘이 공부도 좀 하자~ 이모 걱정하셔', date: '2004.11.02' },
  ],
  updates: [
    { board: '사진첩', title: '첫눈 왔다.. 소원 빌었음', date: '12.05' },
    { board: '다이어리', title: '오늘은 아무 말도 하기 싫다', date: '12.04' },
    { board: '방명록', title: '새 글 2개', date: '12.03' },
    { board: '사진첩', title: '학원 끝나고 오는 길', date: '10.02' },
  ],
  photos: [
    {
      id: 'selca',
      folder: '나',
      src: '/images/profile.png',
      title: '얼짱각도 연습',
      date: '2004.05.02',
      alt: '45도 각도로 찍은 디지털 카메라 셀카 사진',
      caption: '30장 찍어서 건진 한 장.. 나머지는 다 지웠음',
      comments: [
        { name: '이영희', text: '헐 이쁘다 기집애 ㅋㅋ 퍼간다' },
        { name: '박철수', text: '사기다 사기 ㅋㅋㅋ' },
      ],
    },
    {
      id: 'snow',
      folder: '일상',
      scene: 'snow',
      title: '첫눈',
      date: '2004.12.05',
      alt: '밤에 가로등 아래로 눈이 내리는 골목길',
      caption: '학원 끝나고 나왔는데 눈 오고 있었다.. 첫눈 보면서 소원 빌었음. 비밀',
      comments: [{ name: '최수진', text: '나도 그때 학원 앞에 있었는데!! 왜 못 봤지' }],
    },
    {
      id: 'sticker',
      folder: '친구들',
      scene: 'sticker',
      title: '영희랑 스티커사진',
      date: '2004.03.27',
      alt: '두 친구가 네 컷으로 찍은 스티커사진',
      caption: '이번 건 눈 안 감고 다 성공 ㅋㅋ 지갑에 넣어둠',
      comments: [
        { name: '이영희', text: '우리 둘 다 완전 잘 나옴 ♡ 다음엔 다른 기계 가보자' },
        { name: '정민수', text: '둘이 맨날 붙어다니네 ㅋㅋ' },
      ],
    },
    {
      id: 'birthday',
      folder: '친구들',
      scene: 'birthday',
      title: '생일',
      date: '2004.07.21',
      alt: '어두운 방에서 촛불이 켜진 생일 케이크',
      caption: '방학이라 아무도 모를 줄 알았는데 애들이 깜짝 파티 해줌.. 진짜 울 뻔했다',
      comments: [
        { name: '박철수', text: '케이크 내 돈 반 들어갔다 기억해라' },
        { name: '이영희', text: '생일 축하해 하늘아 ♡' },
      ],
    },
    {
      id: 'pcbang',
      folder: '친구들',
      src: '/images/photo-pcbang.png',
      title: 'PC방',
      date: '2004.08.15',
      alt: 'CRT 모니터가 줄지어 놓인 2000년대 PC방 풍경',
      caption: '철수가 겜 하자고 해서 따라감.. 난 2시간 동안 홈피만 함',
      comments: [{ name: '박철수', text: '다음엔 너도 같이 하자 ㅡㅡ' }],
    },
    {
      id: 'bus',
      folder: '일상',
      scene: 'bus',
      title: '학원 끝나고 오는 길',
      date: '2004.10.02',
      alt: '버스 창밖으로 보이는 노을 진 도시',
      caption: '노을이 너무 이뻐서 폰으로 찍었는데 실물이 백배 나음',
      comments: [],
    },
    {
      id: 'noraebang',
      folder: '친구들',
      scene: 'noraebang',
      title: '시험 끝 노래방',
      date: '2004.06.19',
      alt: '조명이 반짝이는 노래방에서 마이크를 든 친구들',
      caption: '셤 끝나자마자 바로 감 ㅋㅋ 영희 고음 올라가다 삑사리 남',
      comments: [{ name: '이영희', text: '그 얘기 하지 마라.. 사진 내려 ㅡㅡ' }],
    },
    {
      id: 'tteokbokki',
      folder: '일상',
      scene: 'tteokbokki',
      title: '학교 앞 떡볶이',
      date: '2004.04.08',
      alt: '학교 앞 분식집 철판 위의 떡볶이',
      caption: '1인분에 천원.. 아줌마 사랑해요',
      comments: [{ name: '정민수', text: '여기 순대도 맛있음' }],
    },
    {
      id: 'school',
      folder: '일상',
      src: '/images/photo-school.png',
      title: '아무도 없는 교실',
      date: '2004.09.03',
      alt: '방과 후 오래된 교실의 나무 책상과 칠판',
      caption: '종례 끝나고 다 가고 나서. 이상하게 이런 게 좋다',
      comments: [],
    },
    {
      id: 'sportsday',
      folder: '친구들',
      scene: 'sportsday',
      title: '체육대회',
      date: '2004.05.21',
      alt: '만국기가 걸린 운동장에서 계주하는 학생들',
      caption: '계주 2등!! 우리 반 목 다 쉼',
      comments: [{ name: '박철수', text: '마지막 주자가 나였다는 거 잊지 마라' }],
    },
    {
      id: 'campfire',
      folder: '친구들',
      scene: 'campfire',
      title: '수련회',
      date: '2004.08.24',
      alt: '밤바다 앞 캠프파이어 주위에 둘러앉은 학생들',
      caption: '캠프파이어 때 부모님 편지 읽다가 다 같이 울었음..',
      comments: [{ name: '최수진', text: '그때 진짜 다 울었지 ㅠㅠ' }],
    },
    {
      id: 'rain',
      folder: '나',
      src: '/images/photo-rain.png',
      title: '비',
      date: '2004.07.11',
      alt: '빗방울이 맺힌 창문 너머로 보이는 흐린 거리',
      caption: '비 오는 날엔 그냥.. 아무 말 없이 노래만 듣고 싶다',
      comments: [{ name: '이지은', text: '우리 하늘이 사춘기구나 ㅋㅋ' }],
    },
  ],
  guestbook: [
    { id: 'seed-1', name: '박철수', message: 'ㅎㅇ', createdAt: '2004-06-01T21:13:00' },
    { id: 'seed-2', name: '이영희', message: '너 오늘 학교 왜 안 왔냐.. 아프면 문자라도 하지', createdAt: '2004-06-02T16:40:00' },
    { id: 'seed-3', name: '정민수', message: '사진 퍼가요~', createdAt: '2004-06-03T23:02:00' },
    { id: 'seed-4', name: '지나가는사람', message: '파도타다 왔어요. bgm 좋네요', createdAt: '2004-06-05T01:27:00' },
    { id: 'seed-5', name: '박철수', message: '일촌 신청 받아줘라 3번째 보낸다', createdAt: '2004-06-07T19:55:00' },
  ],
}

/* ------------------------------------------------------------------ */
/* 영희: 단짝. 핑크 스킨, 홈피 꾸미기에 진심                               */
/* ------------------------------------------------------------------ */

const yeonghee: Homepage = {
  id: 'yeonghee',
  title: '♡ 하늘이랑 나랑 ♡ 영원히..',
  name: '이영희',
  gender: '♀',
  birthday: '1989.11.03',
  since: '2003.04.02',
  intro: '친구는\n두 번째 나래..\n\n하늘아 보고 있지?\n우리 평생 가자 ♡',
  avatar: { portrait: 'yeonghee' },
  mood: 'love',
  bgm: 5,
  today: 23,
  total: 4512,
  theme: {
    bg: '#fde4ee',
    dot: '#f6c3d6',
    frame: '#f7cfdd',
    border: '#e9a5bf',
    accent: '#d9578a',
    tab: '#e9799f',
    tabHover: '#dc5f8a',
  },
  qnaTitle: '영희에 대한 문답 ♡',
  qna: [
    ['이름', '이영희 (영희라고 부르면 화냄. 히야라고 불러주세염)'],
    ['생일', '11월 3일 전갈자리'],
    ['혈액형', 'O형'],
    ['학교', '푸른중 2-3 (하늘이랑 같은 반 ♡)'],
    ['좋아하는 것', '홈피 꾸미기 / 스킨 모으기 / 팥빙수 / 스티커사진'],
    ['싫어하는 것', '내 홈피 사진 말없이 퍼가는 사람'],
    ['보물 1호', '하늘이 ♡ 그리고 도토리 52개'],
    ['하고 싶은 말', '방명록 남기면 꼭 답방 가요 ^^\n펌은 말 남기고 해주세염'],
  ],
  friends: [
    ['단짝', '김하늘', 'haneul'],
    ['같은반', '박철수', 'cheolsu'],
    ['학원', '최수진', 'locked'],
    ['교회오빠', '한승우', 'locked'],
    ['초딩친구', '윤다솜', null],
  ],
  ilchon: [
    { name: '김하늘', relation: '단짝', text: '영희야 사진 내려라.. 진짜로 ㅡㅡ ㅋㅋ', date: '2004.12.05' },
    { name: '최수진', relation: '학원', text: '스킨 바꿨네?? 완전 이쁘다 어디서 샀어', date: '2004.11.30' },
    { name: '박철수', relation: '같은반', text: '도토리 좀 빌려줘', date: '2004.11.21' },
  ],
  updates: [
    { board: '사진첩', title: '팥빙수 데이트 (하늘이랑 ㅋㅋ)', date: '08.03' },
    { board: '다이어리', title: '스킨 바꿨어요 ♡ 도토리 10개 투자', date: '11.29' },
    { board: '방명록', title: '새 글 5개', date: '12.05' },
  ],
  photos: [
    {
      id: 'y-sticker',
      folder: '하늘이랑',
      scene: 'sticker',
      title: '하늘이랑 스티커사진 ♡',
      date: '2004.03.27',
      alt: '두 친구가 네 컷으로 찍은 스티커사진',
      caption: '하늘이도 올렸던데 내 홈피에도 ㅋㅋ 이거 진짜 잘 나옴',
      comments: [{ name: '김하늘', text: '우리 똑같은 사진 올린 거 아무도 모를 듯 ㅋㅋ' }],
    },
    {
      id: 'y-patbingsu',
      folder: '하늘이랑',
      scene: 'patbingsu',
      title: '팥빙수',
      date: '2004.08.03',
      alt: '분식집 테이블 위의 팥빙수 한 그릇',
      caption: '더워서 하늘이랑 빙수 먹으러 감. 숟가락 두 개로 5분 만에 끝',
      comments: [
        { name: '김하늘', text: '다음엔 내가 쏠게 ㅋㅋ' },
        { name: '박철수', text: '나는 왜 안 불렀냐' },
      ],
    },
    {
      id: 'y-noraebang',
      folder: '흑역사',
      scene: 'noraebang',
      title: '노래방 (하늘이가 올린 거 아님)',
      date: '2004.06.19',
      alt: '조명이 반짝이는 노래방에서 마이크를 든 친구들',
      caption: '삑사리 사진 하늘이가 자기 홈피에 올림.. 그래서 나도 하늘이 탬버린 사진 올림 ㅋ',
      comments: [{ name: '김하늘', text: '알았어 알았어 ㅋㅋㅋ 둘 다 내리자' }],
    },
    {
      id: 'y-birthday',
      folder: '하늘이랑',
      scene: 'birthday',
      title: '하늘이 생일 서프라이즈',
      date: '2004.07.21',
      alt: '어두운 방에서 촛불이 켜진 생일 케이크',
      caption: '작전명: 하늘이 울리기. 성공 ㅋㅋ',
      comments: [{ name: '김하늘', text: '진짜 고마워.. ㅠㅠ' }],
    },
  ],
  guestbook: [
    { id: 'seed-y1', name: '김하늘', message: '영희야 스킨 대박이다.. 나도 바꾸고 싶어', createdAt: '2004-11-29T22:10:00' },
    { id: 'seed-y2', name: '최수진', message: '파도 타고 왔어용~ 일촌 신청 받아줘', createdAt: '2004-11-30T19:22:00' },
    { id: 'seed-y3', name: '지나가는사람', message: '사진 너무 예뻐요 퍼가요~', createdAt: '2004-12-01T00:41:00' },
  ],
}

/* ------------------------------------------------------------------ */
/* 철수: 기본 스킨 그대로. 겜이랑 축구 말고는 관심 없음                       */
/* ------------------------------------------------------------------ */

const cheolsu: Homepage = {
  id: 'cheolsu',
  title: '철수의 홈피',
  name: '박철수',
  gender: '♂',
  birthday: '1989.02.14',
  since: '2003.09.10',
  intro: '할 말 없음\n\n방명록에 욕 쓰면\n찾아간다',
  avatar: { portrait: 'cheolsu' },
  mood: 'bored',
  bgm: 4,
  today: 3,
  total: 412,
  theme: DEFAULT_THEME,
  qnaTitle: '프로필',
  qna: [
    ['이름', '철수'],
    ['혈액형', '몰라'],
    ['좋아하는 것', '겜, 축구, 치킨'],
    ['싫어하는 것', '숙제'],
    ['보물 1호', 'Lv.47 전사'],
    ['하고 싶은 말', '일촌 신청 아무나 받음'],
  ],
  friends: [
    ['뒷자리', '김하늘', 'haneul'],
    ['축구부', '정민수', 'minsu'],
    ['같은반', '이영희', 'yeonghee'],
    ['길드장', '검은용사', null],
  ],
  ilchon: [
    { name: '정민수', relation: '축구부', text: '내일 축구 ㄱ?', date: '2004.12.02' },
    { name: '김하늘', relation: '뒷자리', text: '숙제는 니가 해라', date: '2004.12.03' },
  ],
  updates: [
    { board: '사진첩', title: 'Lv.47 찍음', date: '11.18' },
    { board: '방명록', title: '새 글 1개', date: '12.03' },
  ],
  photos: [
    {
      id: 'c-pcgame',
      folder: '겜',
      scene: 'pcgame',
      title: 'Lv.47',
      date: '2004.11.18',
      alt: 'PC방 모니터에 켜진 온라인 게임 화면',
      caption: '드디어 47 찍음. 길드장님 ㄳ',
      comments: [
        { name: '정민수', text: 'ㄷㄷ 언제 잠?' },
        { name: '이영희', text: '공부를 그렇게 해봐라 ㅋㅋ' },
      ],
    },
    {
      id: 'c-soccer',
      folder: '축구',
      scene: 'soccer',
      title: '방과후 축구',
      date: '2004.10.14',
      alt: '해 질 녘 운동장 골대 앞에서 공을 차는 아이들',
      caption: '3:2 이김. 결승골 나',
      comments: [{ name: '정민수', text: '어시 나였음 ㅡㅡ' }],
    },
    {
      id: 'c-sportsday',
      folder: '축구',
      scene: 'sportsday',
      title: '체육대회',
      date: '2004.05.21',
      alt: '만국기가 걸린 운동장에서 계주하는 학생들',
      caption: '계주 마지막 주자 나. 2등은 바통 떨어뜨린 민수 때문임',
      comments: [{ name: '정민수', text: '그 얘기 언제까지 할 거냐' }],
    },
    {
      id: 'c-tteokbokki',
      folder: '기타',
      scene: 'tteokbokki',
      title: '숙제값',
      date: '2004.12.03',
      alt: '학교 앞 분식집 철판 위의 떡볶이',
      caption: '하늘이가 숙제 보여주고 떡볶이 얻어먹음. 원래 내가 사기로 했는데',
      comments: [{ name: '김하늘', text: '야 니가 사기로 했잖아 ㅡㅡ' }],
    },
  ],
  guestbook: [
    { id: 'seed-c1', name: '정민수', message: 'ㅎㅇ', createdAt: '2004-11-18T23:50:00' },
    { id: 'seed-c2', name: '이영희', message: '홈피 좀 꾸며라.. 기본 스킨 뭐냐 ㅋㅋ', createdAt: '2004-11-20T18:03:00' },
    { id: 'seed-c3', name: '검은용사', message: '내일 8시 접속', createdAt: '2004-11-21T01:12:00' },
  ],
}

/* ------------------------------------------------------------------ */
/* 민수: 홈피 만들고 거의 방치. 제목도 기본값                                */
/* ------------------------------------------------------------------ */

const minsu: Homepage = {
  id: 'minsu',
  title: '정민수님의 미니홈피입니다.',
  name: '정민수',
  gender: '♂',
  birthday: '1989.05.30',
  since: '2004.02.11',
  intro: '자기소개를 입력해 주세요.',
  avatar: { portrait: 'minsu' },
  mood: 'sleepy',
  bgm: 1,
  today: 1,
  total: 87,
  theme: DEFAULT_THEME,
  qnaTitle: '프로필',
  qna: [
    ['이름', '민수'],
    ['하고 싶은 말', '귀찮음'],
  ],
  friends: [
    ['초딩동창', '김하늘', 'haneul'],
    ['축구부', '박철수', 'cheolsu'],
  ],
  ilchon: [{ name: '김하늘', relation: '초딩동창', text: '민수야 홈피 좀 꾸며라 ㅋㅋ 휑하다', date: '2004.11.20' }],
  updates: [{ board: '사진첩', title: '라면', date: '09.12' }],
  photos: [
    {
      id: 'm-ramen',
      folder: '기본폴더',
      scene: 'ramen',
      title: '라면',
      date: '2004.09.12',
      alt: '신문지 위에 놓인 양은냄비 라면',
      caption: '맛있음',
      comments: [
        { name: '박철수', text: '이게 다냐 ㅋㅋ' },
        { name: '김하늘', text: '사진 1장 실화?' },
      ],
    },
    {
      id: 'm-campfire',
      folder: '기본폴더',
      scene: 'campfire',
      title: '수련회',
      date: '2004.08.24',
      alt: '밤바다 앞 캠프파이어 주위에 둘러앉은 학생들',
      caption: '난 안 울었음',
      comments: [{ name: '이영희', text: '거짓말 니가 제일 많이 울었어 ㅋㅋㅋ' }],
    },
  ],
  guestbook: [
    { id: 'seed-m1', name: '김하늘', message: '민수야 살아있냐', createdAt: '2004-10-02T21:40:00' },
    { id: 'seed-m2', name: '박철수', message: 'ㅎㅇ', createdAt: '2004-10-15T22:01:00' },
  ],
}

/* ------------------------------------------------------------------ */
/* 지은: 하늘이 사촌언니. 04학번 대학생. 차분한 갈색 스킨                     */
/* ------------------------------------------------------------------ */

const jieun: Homepage = {
  id: 'jieun',
  title: 'everyday.. 그리고 아무것도 아닌 날들',
  name: '이지은',
  gender: '♀',
  birthday: '1985.04.09',
  since: '2002.10.21',
  intro: '스물이 되면\n뭔가 달라질 줄 알았는데\n\n똑같다.\n과제만 늘었을 뿐.',
  avatar: { portrait: 'jieun' },
  mood: 'miss',
  bgm: 6,
  today: 14,
  total: 2961,
  theme: {
    bg: '#efe6d8',
    dot: '#ddcfb9',
    frame: '#e2d4bd',
    border: '#c2ab88',
    accent: '#8a5a3c',
    tab: '#a8805a',
    tabHover: '#946c48',
  },
  qnaTitle: 'about me',
  qna: [
    ['이름', '이지은'],
    ['학교', 'ㅇㅇ대 국문과 04학번'],
    ['좋아하는 것', '카페에 혼자 앉아 있기 / 인디 음악 / 필름카메라'],
    ['요즘', '과제와 엠티와 동아리 사이에서..'],
    ['싫어하는 것', '아침 9시 수업'],
    ['하고 싶은 말', '사진 퍼가지 마세요.\n그냥 보고만 가주세요.'],
  ],
  friends: [
    ['사촌동생', '김하늘', 'haneul'],
    ['과동기', '박서연', 'locked'],
    ['동아리 선배', '강민호', null],
  ],
  ilchon: [
    { name: '박서연', relation: '과동기', text: '내일 1교시 대출 좀..', date: '2004.12.01' },
    { name: '김하늘', relation: '사촌동생', text: '언니 대학교 축제 데려가줘 ㅠㅠ', date: '2004.10.10' },
  ],
  updates: [
    { board: '다이어리', title: '기말 3개 남음', date: '12.06' },
    { board: '사진첩', title: '도서관 (새벽 2시)', date: '12.04' },
    { board: '사진첩', title: '04 대동제', date: '10.08' },
  ],
  photos: [
    {
      id: 'j-library',
      folder: '학교',
      scene: 'library',
      title: '새벽 2시 도서관',
      date: '2004.12.04',
      alt: '스탠드 불빛 아래 펼쳐진 책과 캔커피',
      caption: '캔커피 세 개째. 그래도 리포트는 안 써진다',
      comments: [{ name: '박서연', text: '나 3열람실 ㅋㅋ 같이 야식 ㄱ?' }],
    },
    {
      id: 'j-campus',
      folder: '학교',
      scene: 'campus',
      title: '04 대동제',
      date: '2004.10.08',
      alt: '축제 현수막이 걸린 가을 대학교 건물',
      caption: '첫 대학 축제. 생각보다 별거 없는데 생각보다 좋았다',
      comments: [{ name: '김하늘', text: '언니 나도 데려가지 ㅠㅠ' }],
    },
    {
      id: 'j-snow',
      folder: '그냥',
      scene: 'snow',
      title: '첫눈',
      date: '2004.12.05',
      alt: '밤에 가로등 아래로 눈이 내리는 골목길',
      caption: '하늘이도 첫눈 사진 올렸더라. 같은 날 같은 눈',
      comments: [{ name: '김하늘', text: '언니도 소원 빌었어?' }],
    },
  ],
  guestbook: [
    { id: 'seed-j1', name: '김하늘', message: '언니 나 왔다 가~ 공부 화이팅!', createdAt: '2004-12-04T20:12:00' },
    { id: 'seed-j2', name: '박서연', message: '사진 분위기 좋다.. 필카야?', createdAt: '2004-12-05T02:31:00' },
  ],
}

export const HOMEPAGES: Record<OwnerId, Homepage> = { haneul, yeonghee, cheolsu, minsu, jieun }

/** 이름 → 홈피 (일촌평·방명록에서 이름 클릭으로 이동할 때 사용) */
export const OWNER_BY_NAME: Record<string, OwnerId> = Object.fromEntries(
  Object.values(HOMEPAGES).map((page) => [page.name, page.id]),
) as Record<string, OwnerId>

/** 기존 코드 호환용 */
export const SEED_GUESTBOOK = haneul.guestbook
