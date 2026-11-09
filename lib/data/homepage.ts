import type { GuestbookEntry } from '@/lib/stores'

export const PROFILE = {
  /** 미니홈피 맨 위 제목 */
  title: 'ⓢⓚⓨ 。 비가 오면 생각나는..',
  name: '김하늘',
  gender: '♀',
  birthday: '1989.07.21',
  since: '2003.03.14',
  /** 왼쪽 프로필 사진 아래 짧은 글 */
  intro: '말하지 않아도\n알아주길 바랐던 건\n내 욕심이었나봐..\n\n그래도 오늘은\n조금 괜찮아 :)',
  /** 프로필 탭: 그 시절 유행하던 문답 형식 */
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
  ] as [string, string][],
  /** 일촌 파도타기 목록: [일촌명, 이름] */
  friends: [
    ['단짝', '이영희'],
    ['뒷자리 웬수', '박철수'],
    ['초딩동창', '정민수'],
    ['학원메이트', '최수진'],
    ['사촌언니', '이지은'],
  ] as [string, string][],
}

/** 일촌평: 일촌들이 홈 화면에 남긴 한 줄 */
export const ILCHON_PYEONG = [
  { name: '이영희', relation: '단짝', text: '하늘아 우리 고딩 돼도 꼭 같은 반 하자.. 사랑해 기집애야', date: '2004.12.06' },
  { name: '박철수', relation: '뒷자리 웬수', text: '내일 수학 숙제 좀 보여줘라 떡볶이 쏜다', date: '2004.12.03' },
  { name: '최수진', relation: '학원메이트', text: 'bgm 너무 좋다.. 나도 이걸로 바꿀까', date: '2004.11.28' },
  { name: '정민수', relation: '초딩동창', text: 'ㅋㅋ 사진 잘 보고 간다. 근데 각도 사기 아님?', date: '2004.11.20' },
  { name: '이지은', relation: '사촌언니', text: '우리 하늘이 공부도 좀 하자~ 이모 걱정하셔', date: '2004.11.02' },
]

/** 홈 화면 Updated news */
export const UPDATES = [
  { board: '사진첩', title: '첫눈 왔다.. 소원 빌었음', date: '12.05' },
  { board: '다이어리', title: '오늘은 아무 말도 하기 싫다', date: '12.04' },
  { board: '방명록', title: '새 글 2개', date: '12.03' },
  { board: '사진첩', title: '학원 끝나고 오는 길', date: '10.02' },
]

export const MOODS = [
  { id: 'happy', label: '행복', face: '☺' },
  { id: 'love', label: '설렘', face: '♡' },
  { id: 'miss', label: '그리움', face: '…' },
  { id: 'sad', label: '우울', face: '☂' },
  { id: 'sleepy', label: '피곤', face: 'zZ' },
  { id: 'bored', label: '심심', face: 'ㆀ' },
  { id: 'angry', label: '짜증', face: 'ㅡㅡ' },
]

export type PhotoScene = 'noraebang' | 'tteokbokki' | 'sportsday' | 'bus' | 'sticker' | 'birthday' | 'snow' | 'campfire'

export type Photo = {
  id: string
  folder: '나' | '친구들' | '일상'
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

export const PHOTO_FOLDERS = ['전체', '나', '친구들', '일상'] as const

export const PHOTOS: Photo[] = [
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
]

export const SEED_GUESTBOOK: GuestbookEntry[] = [
  { id: 'seed-1', name: '박철수', message: 'ㅎㅇ', createdAt: '2004-06-01T21:13:00' },
  { id: 'seed-2', name: '이영희', message: '너 오늘 학교 왜 안 왔냐.. 아프면 문자라도 하지', createdAt: '2004-06-02T16:40:00' },
  { id: 'seed-3', name: '정민수', message: '사진 퍼가요~', createdAt: '2004-06-03T23:02:00' },
  { id: 'seed-4', name: '지나가는사람', message: '파도타다 왔어요. bgm 좋네요', createdAt: '2004-06-05T01:27:00' },
  { id: 'seed-5', name: '박철수', message: '일촌 신청 받아줘라 3번째 보낸다', createdAt: '2004-06-07T19:55:00' },
]
