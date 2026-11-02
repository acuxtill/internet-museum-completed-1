import type { GuestbookEntry } from '@/lib/stores'

export const PROFILE = {
  nickname: '☆하늘빛소녀☆',
  name: '김하늘',
  since: '2002.03.14',
  birthday: '1989.07.21',
  blood: 'A형',
  school: '푸른중학교 2학년 3반',
  likes: ['god', '스티커사진', '다마고치', '버디버디', '떡볶이'],
  intro: '안녕하세요~ 하늘이의 홈페이지에 오신 것을 환영합니다!! 방명록 꼭 남기고 가세요 ^^ 퍼가실 땐 출처 남겨주세염~',
  friends: ['★철수★', '영희♡', 'MinSu_2002', '지나가는사람'],
}

export const MOODS = [
  { id: 'happy', label: '행복해요', face: '(^▽^)' },
  { id: 'sleepy', label: '졸려요', face: '(-_-)zZ' },
  { id: 'sad', label: '우울해요', face: '(T_T)' },
  { id: 'angry', label: '짜증나요', face: '(-_-#)' },
  { id: 'love', label: '두근두근', face: '(*^^*)' },
]

export const PHOTOS = [
  { src: '/images/profile.png', title: '셀카 ㅋㅋ', date: '2004.05.02', alt: '45도 각도로 찍은 디지털 카메라 셀카 사진' },
  { src: '/images/photo-pcbang.png', title: 'PC방에서 친구들이랑', date: '2004.08.15', alt: 'CRT 모니터가 줄지어 놓인 2000년대 PC방 풍경' },
  { src: '/images/photo-school.png', title: '우리 반 교실', date: '2004.09.03', alt: '방과 후 오래된 교실의 나무 책상과 칠판' },
  { src: '/images/photo-rain.png', title: '비 오는 날 창밖', date: '2004.07.11', alt: '빗방울이 맺힌 창문 너머로 보이는 흐린 거리' },
]

export const SEED_GUESTBOOK: GuestbookEntry[] = [
  { id: 'seed-1', name: '철수', message: 'ㅎㅇ', createdAt: '2004-06-01T21:13:00' },
  { id: 'seed-2', name: '영희', message: '너 오늘 학교 왜 안 왔냐', createdAt: '2004-06-02T16:40:00' },
  { id: 'seed-3', name: '민수', message: '퍼가요~', createdAt: '2004-06-03T23:02:00' },
  { id: 'seed-4', name: '지나가는사람', message: '잘 보고 갑니다 ^^', createdAt: '2004-06-05T01:27:00' },
  { id: 'seed-5', name: '★철수★', message: '일촌 신청 받아줘라 -_-;; 3번째 보낸다', createdAt: '2004-06-07T19:55:00' },
]
