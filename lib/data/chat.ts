import type { ChatMessage } from '@/lib/stores'

export const SLANG: Record<string, string> = {
  ㅎㅇ: '하이(Hi)를 줄여 표현한 인터넷 용어',
  ㅎㅇㅎㅇ: '"ㅎㅇ"를 두 번. 반가움이 두 배',
  ㄱㄱ: '"고고(Go Go)". 지금 바로 하자는 뜻',
  'ㄱ?': '"고?" 같이 할래? 라는 제안',
  ㅇㅇ: '"응응". 짧고 굵은 긍정',
  ㅋㅋ: '웃음소리 "크크". 개수가 많을수록 더 웃김',
  ㅠㅠ: '눈물 흘리는 눈 모양. 슬픔·감동',
  ㅂㅂ: '"바이바이(Bye Bye)"',
  방가방가: '"반가워"를 귀엽게. 채팅방 입장 인사의 정석',
  하이루: '"하이(Hi)" + "~루". 2000년대 초반 국민 인사',
  님들: '채팅방의 불특정 다수를 부르는 말',
  뭐함: '"뭐 해?" 채팅의 시작을 여는 질문',
  즐: '"즐겁게 지내라"에서 변해 "꺼져"라는 뜻으로 쓰인 말',
  안습: '"안구에 습기가 찬다". 너무 안타깝다는 뜻',
  지못미: '"지켜주지 못해 미안해"',
  열공: '"열심히 공부"의 줄임말',
  퍼가요: '남의 글이나 사진을 가져갈 때 남기던 인사',
  일촌: '미니홈피에서 서로 맺는 가장 가까운 친구 관계',
  도토리: '미니홈피 BGM과 스킨을 사던 사이버 머니',
  방제: '"방 제목". 채팅방의 이름',
  겜: '"게임"의 줄임말',
  '-_-;': '식은땀을 흘리는 무표정 이모티콘',
  '^^': '웃는 눈 모양 이모티콘',
}

const TERMS = Object.keys(SLANG).sort((a, b) => b.length - a.length)
const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
export const SLANG_PATTERN = new RegExp(`(${TERMS.map(escape).join('|')})`, 'g')

export const CHAT_BOTS = ['철수', '영희', '민수', '★별★']

const at = (minutes: number) => new Date(Date.UTC(2004, 5, 12, 13, minutes)).toISOString()

export const SEED_CHAT: ChatMessage[] = [
  { id: 'seed-0', nickname: 'SYSTEM', text: '[자유 채팅방]에 오신 것을 환영합니다. 욕설은 강퇴!', createdAt: at(0), kind: 'system' },
  { id: 'seed-1', nickname: '철수', text: 'ㅎㅇㅎㅇ', createdAt: at(1), kind: 'bot' },
  { id: 'seed-2', nickname: '영희', text: 'ㅎㅇ', createdAt: at(1), kind: 'bot' },
  { id: 'seed-3', nickname: '민수', text: '님들 뭐함', createdAt: at(2), kind: 'bot' },
  { id: 'seed-4', nickname: '철수', text: '겜 ㄱ?', createdAt: at(2), kind: 'bot' },
  { id: 'seed-5', nickname: '영희', text: 'ㅇㅇ', createdAt: at(3), kind: 'bot' },
  { id: 'seed-6', nickname: '민수', text: 'ㄱㄱ', createdAt: at(3), kind: 'bot' },
  { id: 'seed-7', nickname: '★별★', text: '하이루~ 방가방가 ^^', createdAt: at(4), kind: 'bot' },
]

const REPLIES: { match: RegExp; lines: string[] }[] = [
  { match: /ㅎㅇ|하이|안녕|방가/, lines: ['방가방가~', 'ㅎㅇ ^^', '하이루~ 어서와', '오 뉴비닷'] },
  { match: /ㅋ/, lines: ['ㅋㅋㅋㅋㅋㅋ', '아 웃기네 ㅋㅋ', 'ㅋㅋ 공감'] },
  { match: /겜|게임|ㄱㄱ/, lines: ['ㄱㄱ 어디서 만남?', '나 숙제해야 되는데 ㅠㅠ', '30분만 ㄱㄱ'] },
  { match: /\?|뭐함/, lines: ['그냥 노래 들음', '숙제하기 싫어서 채팅함 ㅋㅋ', '님은 뭐함?'] },
  { match: /ㅠ|슬퍼|우울/, lines: ['안습 ㅠㅠ', '지못미...', '힘내요 ^^'] },
  { match: /ㅂㅂ|잘자|간다/, lines: ['ㅂㅂ~', '잘 가요~ 또 와요', '벌써 감? ㅠㅠ'] },
]
const FALLBACK = ['ㅇㅇ', '오 ㄹㅇ?', '헐 대박', '-_-;', '그거 일촌한테 들었음 ㅋㅋ', '님 홈피 주소 머임?', '도토리 있는 사람?']

export function pickReply(text: string, seed: number) {
  const rule = REPLIES.find((entry) => entry.match.test(text))
  const pool = rule ? rule.lines : FALLBACK
  return pool[seed % pool.length]
}
