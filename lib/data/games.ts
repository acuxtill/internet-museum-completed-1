export const TYPING_SENTENCES = [
  '나는 오늘도 인터넷을 한다.',
  '방명록에 퍼가요 한 줄 남기고 갑니다.',
  '전화선 뽑지 마세요 지금 접속 중이에요!',
  '도토리 열 개로 홈피 BGM을 바꿨다.',
  '모뎀 소리가 들리면 인터넷이 시작된다.',
  '오늘의 기분은 맑음 가끔 흐림입니다.',
  '일촌 신청 받아주세요 ^^',
  '플래시 게임 하다가 숙제를 잊어버렸다.',
  '버디버디 쪽지 왔어요 확인해 주세요.',
  '오늘 미니홈피 투데이가 백 명을 넘었다.',
  '엄마 나 숙제하려고 컴퓨터 켠 거야.',
  '파도타기 하다 보니 새벽 두 시가 되었다.',
  '세이클럽 아바타 옷을 새로 샀어요.',
  'MP3에 노래 오십 곡을 꽉 채워 넣었다.',
  '퍼가요 하실 때는 출처를 꼭 남겨 주세요.',
  '지식인에 물어보면 누군가 답해 줄 거야.',
  '디카로 찍은 사진을 사진첩에 올렸다.',
  '얼짱 각도는 위에서 사선으로 찍어야 한다.',
  '오늘의 운세는 대길이라고 나왔어요.',
  '피시방 한 시간에 천 원이던 시절이 있었다.',
  '싸이 BGM 바꿨는데 들으러 와 줘.',
  '홈페이지 대문에 반짝이 글씨를 달았다.',
  '방장님 강퇴는 하지 말아 주세요.',
  '플로피 디스크에 리포트를 저장했다.',
  '접속이 끊겨서 처음부터 다시 받는 중이다.',
  '즐겨찾기에 새로운 사이트를 추가했다.',
  '나 지금 PC방인데 너도 올래?',
  '인터넷 소설 다음 편이 언제 올라올까?',
  '다운로드 남은 시간 세 시간 이십 분.',
  '외계어로 쓴 대화명은 아무도 못 읽는다.',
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
  {
    question: '미니홈피에서 일촌의 홈피를 타고 계속 넘어 다니던 것을 부르던 말은?',
    choices: ['서핑', '파도타기', '스크롤', '점프'],
    answer: 1,
    explanation: '일촌 목록을 따라 홈피에서 홈피로 넘어 다니는 걸 "파도타기"라고 불렀어요.',
  },
  {
    question: '3.5인치 플로피 디스크(2HD) 한 장의 용량은?',
    choices: ['1.44MB', '128MB', '700MB', '4.7GB'],
    answer: 0,
    explanation: '1.44MB. MP3 한 곡도 다 안 들어가서 리포트나 문서를 옮길 때 주로 썼어요.',
  },
  {
    question: '보통 CD-R 한 장에 담을 수 있는 용량은?',
    choices: ['1.44MB', '약 700MB', '약 4.7GB', '약 25GB'],
    answer: 1,
    explanation: '약 700MB(80분). 4.7GB는 DVD, 25GB는 블루레이 한 층의 용량이에요.',
  },
  {
    question: '네이버 "지식iN" 서비스가 시작된 해는?',
    choices: ['1998년', '2002년', '2008년', '2012년'],
    answer: 1,
    explanation: '2002년 시작. 사람들이 서로 묻고 답하는 지식 검색으로 큰 인기를 끌었어요.',
  },
  {
    question: '하이텔·천리안·나우누리는 무엇이었을까?',
    choices: ['게임기', 'PC통신 서비스', 'MP3 플레이어', '휴대폰 브랜드'],
    answer: 1,
    explanation: '전화선으로 접속하던 PC통신 서비스예요. 동호회와 채팅이 이곳에서 시작됐죠.',
  },
  {
    question: '동창을 찾아 주는 서비스로 1999년 등장해 큰 열풍을 일으킨 사이트는?',
    choices: ['아이러브스쿨', '유튜브', '인스타그램', '카카오스토리'],
    answer: 0,
    explanation: '아이러브스쿨. 연락이 끊긴 초등학교 동창을 찾아 동창회가 줄을 이었어요.',
  },
  {
    question: '"안녕ㅎr세요"처럼 글자를 비슷한 기호로 바꿔 쓰던 말투를 부르던 이름은?',
    choices: ['급식체', '외계어', '신조어', '초성체'],
    answer: 1,
    explanation: '외계어. 어른들은 못 읽는 우리끼리의 글씨였어요.',
  },
  {
    question: '인터넷 익스플로러에서 지금 보는 페이지를 즐겨찾기에 추가하는 단축키는?',
    choices: ['Ctrl + C', 'Ctrl + D', 'Ctrl + Z', 'Alt + F4'],
    answer: 1,
    explanation: 'Ctrl + D. 지금도 대부분의 브라우저에서 북마크 단축키로 쓰여요.',
  },
  {
    question: '피처폰 시절 문자 메시지(SMS) 한 통에 쓸 수 있던 한글 글자 수는?',
    choices: ['20자', '40자', '140자', '무제한'],
    answer: 1,
    explanation: '한글 40자(80바이트). 넘치면 요금이 두 배라 띄어쓰기까지 아꼈어요.',
  },
  {
    question: '전화 모뎀의 최고 속도로 흔히 쓰이던 숫자는?',
    choices: ['56Kbps', '1Gbps', '5G', '100Mbps'],
    answer: 0,
    explanation: '56K 모뎀. 사진 한 장이 위에서부터 한 줄씩 천천히 나타났어요.',
  },
  {
    question: '2000년 플래시 애니메이션으로 큰 인기를 끈 "엽기토끼"의 이름은?',
    choices: ['마시마로', '뿌까', '졸라맨', '둘리'],
    answer: 0,
    explanation: '마시마로. 플래시 애니메이션이 메일과 게시판을 타고 퍼지며 캐릭터 상품까지 나왔어요.',
  },
  {
    question: '네이버 블로그 서비스가 시작된 해는?',
    choices: ['1999년', '2003년', '2010년', '2015년'],
    answer: 1,
    explanation: '2003년. 이웃 추가와 "잘 보고 갑니다" 댓글 문화가 함께 자랐어요.',
  },
  {
    question: '유튜브가 한국어 서비스를 시작한 해는?',
    choices: ['2001년', '2005년', '2008년', '2014년'],
    answer: 2,
    explanation: '2008년. 유튜브 설립은 2005년이고, 그 전까지 국내에서는 UCC 사이트들이 인기였어요.',
  },
  {
    question: '아이폰이 한국에 처음 정식 출시된 해는?',
    choices: ['2005년', '2007년', '2009년', '2012년'],
    answer: 2,
    explanation: '2009년 11월 아이폰 3GS. 이때부터 스마트폰 시대가 본격적으로 열렸어요.',
  },
  {
    question: '카카오톡이 처음 출시된 해는?',
    choices: ['2004년', '2007년', '2010년', '2013년'],
    answer: 2,
    explanation: '2010년. 문자 대신 메신저로 대화하게 되면서 버디버디·네이트온 시대가 저물었어요.',
  },
  {
    question: '스타크래프트가 처음 출시된 해는?',
    choices: ['1998년', '2003년', '2008년', '2010년'],
    answer: 0,
    explanation: '1998년. 초고속 인터넷 보급과 함께 PC방 열풍을 이끌었어요.',
  },
  {
    question: '셀카를 얼굴이 작아 보이게 위쪽 사선에서 찍던 방법을 부르던 말은?',
    choices: ['인생샷', '얼짱 각도', '셀카봉', '하이앵글 컷'],
    answer: 1,
    explanation: '얼짱 각도. 디카와 미니홈피 사진첩 시대의 필수 기술이었어요.',
  },
  {
    question: '세이클럽·버디버디에서 돈을 내고 꾸미던 것은?',
    choices: ['아바타', 'NFT', '이모지', '프로필 동영상'],
    answer: 0,
    explanation: '아바타 옷과 아이템을 사서 나를 꾸몄어요. 미니홈피의 미니미와 비슷한 문화예요.',
  },
]

export const QUIZ_ROUND = 6

/** 매 판마다 문제와 보기 순서를 섞어서 새로 낸다 */
export function pickQuiz(): QuizQuestion[] {
  return shuffle(QUIZ)
    .slice(0, QUIZ_ROUND)
    .map((q) => {
      const order = shuffle(q.choices.map((_, i) => i))
      return { ...q, choices: order.map((i) => q.choices[i]), answer: order.indexOf(q.answer) }
    })
}

export function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export const MEMORY_ICONS = ['💾', '📼', '📟', '💿', '📠', '🖱️', '📺', '🎮', '📞', '📷', '🎧', '🕹️', '📀', '✉️', '🖨️', '📻']
export const MEMORY_PAIRS = 8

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
