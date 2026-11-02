export const TYPING_SENTENCES = [
  '나는 오늘도 인터넷을 한다.',
  '방명록에 퍼가요 한 줄 남기고 갑니다.',
  '전화선 뽑지 마세요 지금 접속 중이에요!',
  '도토리 열 개로 홈피 BGM을 바꿨다.',
  '모뎀 소리가 들리면 인터넷이 시작된다.',
  '오늘의 기분은 맑음 가끔 흐림입니다.',
  '일촌 신청 받아주세요 ^^',
  '플래시 게임 하다가 숙제를 잊어버렸다.',
]

export const TYPING_ROUND = 3

export type QuizQuestion = {
  question: string
  choices: string[]
  answer: number
  explanation: string
}

export const QUIZ: QuizQuestion[] = [
  {
    question: '다음 중 2000년대 초반 개인 홈페이지에서 흔히 볼 수 있었던 것은?',
    choices: ['방명록', 'NFT', '숏폼', 'AI 챗봇'],
    answer: 0,
    explanation: '방명록은 방문자가 인사를 남기는 공간으로, 개인 홈페이지의 필수 메뉴였어요.',
  },
  {
    question: '미니홈피에서 BGM과 스킨을 사는 데 쓰던 사이버 머니는?',
    choices: ['코인', '도토리', '포인트', '젬'],
    answer: 1,
    explanation: '도토리 1개는 100원. 좋아하는 노래 한 곡을 BGM으로 걸려면 도토리 5개가 필요했죠.',
  },
  {
    question: '전화 모뎀으로 인터넷에 접속할 때 생기던 일은?',
    choices: ['화면이 4K로 바뀐다', '집 전화를 쓸 수 없다', '자동으로 백업된다', '와이파이가 켜진다'],
    answer: 1,
    explanation: '전화선을 함께 쓰기 때문에 접속 중에는 전화가 불통! 엄마가 전화를 들면 접속이 끊겼어요.',
  },
  {
    question: '채팅방에서 "즐"이 원래 뜻했던 것은?',
    choices: ['즐겁게 지내라', '즐겨찾기', '즉시 로그아웃', '즐거운 게임'],
    answer: 0,
    explanation: '"즐겁게 지내라"로 시작했지만 점점 "꺼져"라는 의미로 바뀌어 쓰였어요.',
  },
  {
    question: '2000년대 중반 사용자가 직접 만든 동영상을 부르던 말은?',
    choices: ['릴스', '쇼츠', 'UCC', '브이로그'],
    answer: 2,
    explanation: 'UCC(User Created Contents). 2006년 무렵 동영상 UCC 열풍이 불었어요.',
  },
  {
    question: 'PC통신 시절 화면 하단에 명령어를 입력하던 방식은?',
    choices: ['터치 제스처', '음성 명령', '번호/명령어 입력', 'QR 코드'],
    answer: 2,
    explanation: '"go 메뉴명"이나 번호를 입력해 이동했어요. 마우스 없이 키보드만으로!',
  },
]

const HANGUL_START = 0xac00
const HANGUL_END = 0xd7a3
const COMPLEX_VOWELS = new Set([9, 10, 11, 14, 15, 16, 19])
const COMPLEX_FINALS = new Set([3, 5, 6, 9, 10, 11, 12, 13, 14, 15, 18])

export function keystrokes(text: string) {
  let total = 0
  for (const char of text) {
    const code = char.charCodeAt(0)
    if (code < HANGUL_START || code > HANGUL_END) {
      total += 1
      continue
    }
    const offset = code - HANGUL_START
    const medial = Math.floor((offset % 588) / 28)
    const final = offset % 28
    total += 2 + (COMPLEX_VOWELS.has(medial) ? 1 : 0)
    if (final) total += COMPLEX_FINALS.has(final) ? 2 : 1
  }
  return total
}

export function typingRank(cpm: number) {
  if (cpm >= 600) return 'TOP 1%'
  if (cpm >= 450) return 'TOP 5%'
  if (cpm >= 300) return 'TOP 20%'
  if (cpm >= 200) return 'TOP 50%'
  return 'TOP 80%'
}
