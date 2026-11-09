import type { ChatMessage } from '@/lib/stores'

/* ------------------------------------------------------------------ */
/* 2000년대 인터넷 유행어 사전 (채팅에서 밑줄 + 툴팁으로 표시됨)            */
/* ------------------------------------------------------------------ */

export const SLANG: Record<string, string> = {
  // 인사
  ㅎㅇ: '하이(Hi)를 줄여 표현한 인터넷 용어',
  ㅎㅇㅎㅇ: '"ㅎㅇ"를 두 번. 반가움이 두 배',
  방가방가: '"반가워"를 귀엽게. 채팅방 입장 인사의 정석',
  하이루: '"하이(Hi)" + "~루". 2000년대 초반 국민 인사',
  하이룽: '"하이루"를 더 귀엽게 늘인 말',
  ㅂㅂ: '"바이바이(Bye Bye)"',
  ㅃㅃ: '"빠이빠이". ㅂㅂ보다 조금 더 발랄한 작별',
  즐팅: '"즐거운 채팅". 채팅방 작별 인사',
  // 짧은 대답
  ㄱㄱ: '"고고(Go Go)". 지금 바로 하자는 뜻',
  'ㄱ?': '"고?" 같이 할래? 라는 제안',
  ㅇㅇ: '"응응". 짧고 굵은 긍정',
  ㅇㅋ: '"오케이(OK)"',
  ㄴㄴ: '"노노(No No)". 아니라는 뜻',
  ㄳ: '"감사"의 초성. 짧게 고마움을 전할 때',
  감솨: '"감사"를 귀엽게 비튼 말',
  쌩유: '"땡큐(Thank you)"를 장난스럽게',
  ㅈㅅ: '"죄송"의 초성',
  ㅊㅋ: '"축하"의 초성',
  // 감정 표현
  ㅋㅋ: '웃음소리 "크크". 개수가 많을수록 더 웃김',
  ㅎㅎ: '"히히/흐흐". ㅋㅋ보다 조금 수줍은 웃음',
  ㅠㅠ: '눈물 흘리는 눈 모양. 슬픔·감동',
  ㄷㄷ: '"덜덜". 무섭거나 놀라서 떠는 모습',
  ㅎㄷㄷ: '"후덜덜". 너무 놀라 다리가 후들거림',
  후덜덜: '놀라거나 무서워 몸이 떨린다는 뜻',
  허걱: '깜짝 놀랐을 때 내는 소리',
  헐: '어이없거나 놀랐을 때. 2000년대 중반부터 크게 유행',
  대박: '엄청나다! 놀라움과 감탄의 만능 표현',
  '대략 난감': '"대략" + "난감". 어찌할 바를 모르겠다는 뜻',
  OTL: '무릎 꿇고 좌절한 사람 모양 (O=머리, T=팔, L=다리)',
  므흣: '뭔가 흐뭇하고 음흉한 미소',
  안습: '"안구에 습기가 찬다". 너무 안타깝다는 뜻',
  지못미: '"지켜주지 못해 미안해"',
  // 칭찬·평가
  짱: '최고라는 뜻. "짱이다", "얼짱", "몸짱"으로 쓰임',
  캡: '"캡틴(Captain)"에서 온 말. 최고라는 뜻',
  얼짱: '"얼굴이 짱". 얼짱 카페가 대유행',
  몸짱: '"몸이 짱". 몸매가 좋은 사람',
  완소: '"완전 소중". 정말 아끼는 것',
  훈남: '"훈훈한 남자". 보면 기분 좋아지는 남자',
  훈녀: '"훈훈한 여자"',
  엽기: '기괴하고 황당한 것. 엽기 사진·엽기 플래시가 유행',
  간지: '멋이나 폼이 난다는 뜻',
  // 채팅방 문화
  님들: '채팅방의 불특정 다수를 부르는 말',
  뭐함: '"뭐 해?" 채팅의 시작을 여는 질문',
  즐: '"즐겁게 지내라"에서 변해 "꺼져"라는 뜻으로 쓰인 말',
  강퇴: '"강제 퇴장". 방장의 막강한 권력',
  도배: '같은 말을 계속 올려 화면을 덮는 행위. 강퇴 1순위',
  눈팅: '글은 안 쓰고 눈으로만 구경하는 것',
  방제: '"방 제목". 채팅방의 이름',
  방장: '채팅방을 만든 사람. 강퇴 권한이 있다',
  쪽지: '메신저·카페에서 주고받던 짧은 개인 메시지',
  '~염': '"~요"를 귀엽게. "안녕하세염"',
  // 미니홈피 문화
  일촌: '미니홈피에서 서로 맺는 가장 가까운 친구 관계',
  일촌평: '일촌이 내 홈피 첫 화면에 남기는 한 줄 평',
  도토리: '미니홈피 BGM과 스킨을 사던 사이버 머니',
  파도타기: '일촌의 일촌을 타고 남의 홈피를 구경하던 놀이',
  미니미: '미니홈피 속 내 작은 아바타',
  방명록: '홈피에 방문한 사람이 남기는 인사 게시판',
  퍼가요: '남의 글이나 사진을 가져갈 때 남기던 인사',
  펌: '"퍼옴". 다른 곳에서 가져온 글',
  냉무: '"내용 무". 제목만 있고 본문은 없는 글',
  업뎃: '"업데이트". 홈피 사진·다이어리를 새로 올림',
  // 생활
  열공: '"열심히 공부"의 줄임말',
  셤: '"시험"의 줄임말',
  겜: '"게임"의 줄임말',
  지름신: '충동구매를 부추기는 가상의 신. "지름신이 강림했다"',
  귀차니즘: '"귀찮다" + "-ism". 만사가 귀찮은 상태',
  // 이모티콘
  '-_-;': '식은땀을 흘리는 무표정 이모티콘',
  '-_-': '무표정. 어이없거나 시큰둥할 때',
  'ㅡㅡ': '살짝 짜증 난 무표정',
  '^^': '웃는 눈 모양 이모티콘',
  '^^;': '웃고는 있지만 식은땀',
  '(__)': '고개 숙여 꾸벅 인사하는 모습',
}

const TERMS = Object.keys(SLANG).sort((a, b) => b.length - a.length)
const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
export const SLANG_PATTERN = new RegExp(`(${TERMS.map(escape).join('|')})`, 'g')

/* ------------------------------------------------------------------ */
/* 봇 캐릭터                                                           */
/* ------------------------------------------------------------------ */

export const CHAT_BOTS = ['철수', '영희', '민수', '★별★'] as const
type Bot = (typeof CHAT_BOTS)[number]

/** 이름으로 불렀을 때 알아듣는 단어 */
const BOT_CALLS: Record<Bot, RegExp> = {
  철수: /철수/,
  영희: /영희/,
  민수: /민수/,
  '★별★': /별(?!로)/,
}

const at = (minutes: number) => new Date(Date.UTC(2004, 5, 12, 13, minutes)).toISOString()

export const SEED_CHAT: ChatMessage[] = [
  { id: 'seed-0', nickname: 'SYSTEM', text: '[자유 채팅방]에 오신 것을 환영합니다. 욕설·도배는 강퇴!', createdAt: at(0), kind: 'system' },
  { id: 'seed-1', nickname: '철수', text: 'ㅎㅇㅎㅇ', createdAt: at(1), kind: 'bot' },
  { id: 'seed-2', nickname: '영희', text: 'ㅎㅇ ^^', createdAt: at(1), kind: 'bot' },
  { id: 'seed-3', nickname: '민수', text: '님들 뭐함', createdAt: at(2), kind: 'bot' },
  { id: 'seed-4', nickname: '철수', text: '겜 ㄱ?', createdAt: at(2), kind: 'bot' },
  { id: 'seed-5', nickname: '민수', text: 'ㄴㄴ 내일 셤임 ㅠㅠ', createdAt: at(3), kind: 'bot' },
  { id: 'seed-6', nickname: '영희', text: '민수 안습 ㅋㅋ 열공해~', createdAt: at(3), kind: 'bot' },
  { id: 'seed-7', nickname: '★별★', text: '하이루~ 방가방가 ^^ 저 얼짱 카페에서 왔어염', createdAt: at(4), kind: 'bot' },
  { id: 'seed-8', nickname: '철수', text: '헐 ㅎㄷㄷ', createdAt: at(4), kind: 'bot' },
]

/* ------------------------------------------------------------------ */
/* 대답 규칙                                                           */
/* ------------------------------------------------------------------ */

/** 봇이 질문을 하면, 사용자의 다음 대답을 이 주제로 이어받는다. */
type FollowKey = 'game' | 'age' | 'hompy' | 'music' | 'homework' | 'food' | 'like' | 'what' | 'open'
type Line = string | { t: string; ask: FollowKey }
type Lines = Partial<Record<Bot | 'all', Line[]>>

type Intent = { id: string; match: RegExp; lines: Lines; chime?: string[] }

const INTENTS: Intent[] = [
  {
    id: 'insult',
    match: /(바보|멍청|ㅅㅂ|시발|씨발|꺼져|닥쳐|미친|병신)/,
    lines: {
      철수: ['-_- 방장으로서 경고함. 욕하면 강퇴임', '즐 ㅡㅡ 한 번만 더 하면 강퇴'],
      all: ['즐 ㅡㅡ', '헐 왜 그래염 ㅠㅠ', '-_-; 대략 난감'],
    },
    chime: ['ㅇㅇ 방장님 강퇴 ㄱㄱ', '착하게 채팅해염 ^^;'],
  },
  {
    id: 'bye',
    match: /(ㅂㅂ|ㅃㅃ|ㅂㅇ|잘\s?자|간다|갈게|나감|나갈게|바이|빠이)/,
    lines: {
      철수: ['ㅂㅂ {nick}님 담에 겜 ㄱㄱ', '벌써 감? 방장 허락 받고 가야지 ㅋㅋ ㅂㅂ'],
      영희: ['잘 가~ 내 홈피 방명록 남기고 가 ^^', '{nick}님 ㅂㅂ~ 즐팅했어 ♡'],
      민수: ['ㅂㅂ', 'ㅃㅃ'],
      '★별★': ['ㅂㅂ염~ 또 놀러 와염 ^^', '벌써 가염? ㅠㅠ 지못미'],
    },
    chime: ['ㅂㅂ~', 'ㅃㅃ ^^', '즐팅~'],
  },
  {
    id: 'greet',
    match: /(ㅎㅇ|하이|안녕|방가|반가|ㅎㅇㅎㅇ|헬로|hello|hi\b)/i,
    lines: {
      철수: ['ㅎㅇ {nick}님 방장 철수임 ㅋㅋ', 'ㅎㅇㅎㅇ 어서 와~ 처음 옴?'],
      영희: ['{nick}님 방가방가~ ^^', '하이루~ {nick}님 닉 귀엽다 ^^'],
      민수: ['ㅎㅇ', 'ㅎㅇ ㅋㅋ'],
      '★별★': ['하이룽~ {nick}님 방가방가 ^^', '어머 방가워염~ (__)'],
    },
    chime: ['ㅎㅇㅎㅇ', '방가~ ^^', '하이루~'],
  },
  {
    id: 'thanks',
    match: /(ㄳ|ㄱㅅ|고마|감사|땡큐|쌩유|감솨|thx)/i,
    lines: { all: ['ㅋㅋ 천만에~', '감솨는 무슨 ^^', '별말씀을~ (__)', '쌩유 받았음 ㅋㅋ'] },
  },
  {
    id: 'sorry',
    match: /(ㅈㅅ|미안|죄송|쏘리|sorry)/i,
    lines: { all: ['괜찮아염 ^^', 'ㅇㅋ 용서해줌 ㅋㅋ', '에이 뭘 그런 걸로 ^^;'] },
  },
  {
    id: 'bot',
    match: /(봇|로봇|ai|인공지능|사람\s?맞|사람이야|자동)/i,
    lines: {
      철수: ['나 사람임 -_- 타자가 빨라서 그럼', '봇은 무슨 ㅋㅋ 방장 철수다'],
      영희: ['헐 봇이라니 ㅠㅠ 나 상처받음', '나 사람이거든? ㅡㅡ ㅋㅋ'],
      민수: ['ㄴㄴ 사람', '봇이면 숙제 대신 해주지 ㅋㅋ'],
      '★별★': ['ㅋㅋ 이렇게 귀여운 봇 봤어염? ^^', '봇 아니에염~ 얼짱 각도 사진으로 증명 가능 ㅋㅋ'],
    },
  },
  {
    id: 'age',
    match: /(몇\s?살|나이|몇\s?학년|중딩|고딩|초딩)/,
    lines: {
      철수: [{ t: '나 15살 중2 ㅋㅋ {nick}님은?', ask: 'age' }],
      영희: [{ t: '나도 중2~ ^^ {nick}님은 몇 살이야?', ask: 'age' }],
      민수: ['14 중1', { t: '중1임 ㅇㅇ 님은?', ask: 'age' }],
      '★별★': [{ t: '열일곱 고1이에염~ 언니라고 불러염 ^^ {nick}님은?', ask: 'age' }],
    },
  },
  {
    id: 'where',
    match: /(어디\s?살|사는\s?곳|어디야|어디임|어디\s?사)/,
    lines: {
      철수: ['서울 ㅋㅋ 동네는 비밀', '우리 집 앞에 PC방 3개 있음 ㅋㅋ 부럽지?'],
      영희: ['부산이야~ 바다 보이는 데 ^^', '그건 비밀~ 일촌 되면 알려줄게 ^^'],
      민수: ['몰라 ㅋㅋ', '인천'],
      '★별★': ['대구에염~ 얼짱 카페 정모는 서울에서 함 ^^'],
    },
  },
  {
    id: 'who',
    match: /(누구|이름|정체|자기소개|소개)/,
    lines: {
      철수: ['이 방 방장 철수 ㅋㅋ 겜 좋아함', '철수임 ㅇㅇ 취미는 PC방'],
      영희: ['영희야~ 미니홈피 꾸미는 게 취미 ^^'],
      민수: ['민수. 귀차니즘 회장', '민수 ㅇㅇ'],
      '★별★': ['★별★이에염~ 얼짱 카페 회원 ^^ 므흣'],
    },
  },
  {
    id: 'game',
    match: /(겜|게임|pc방|피씨방|ㄱㄱ|한판|렙업|레벨|퀘스트|아이템|길드|스타|카트)/i,
    lines: {
      철수: [
        { t: '{nick}님도 겜 함? 한판 ㄱ?', ask: 'game' },
        'PC방 가고 싶다... 용돈 다 씀 ㅠㅠ',
        'ㄱㄱ 나 어제 렙업 3번 함 ㅋㅋ 짱이지?',
      ],
      영희: ['또 겜 얘기 ㅡㅡ 남자애들이란...', '나 겜은 잘 몰라~ 홈피 꾸미는 게 더 재밌어 ^^'],
      민수: ['숙제해야 되는데... 30분만 ㄱㄱ', '겜 하다가 엄마한테 걸림 OTL'],
      '★별★': ['겜 잘하는 남자 완소 ^^', '저 겜 하면 맨날 져염 ㅠㅠ 안습'],
    },
    chime: ['{other} 또 겜 얘기 ㅋㅋ', '나도 끼워줘 ㅋㅋ', 'ㄱㄱ 나도 함'],
  },
  {
    id: 'hompy',
    match: /(홈피|미니홈피|일촌|도토리|방명록|파도타기|미니미|스킨|사진첩|다이어리|싸이|bgm)/i,
    lines: {
      영희: [
        { t: '{nick}님 홈피 있어? 일촌 ㄱ? ^^', ask: 'hompy' },
        '어제 도토리로 BGM 바꿨는데 대박 좋음~',
        '방명록 남겨주면 나도 꼭 답방 갈게 ^^',
      ],
      '★별★': ['내 사진첩에 얼짱 각도 사진 업뎃함 ㅋㅋ 퍼가요 금지염', { t: '{nick}님 미니미 뭐 입혔어염?', ask: 'hompy' }],
      철수: ['도토리 있으면 나 좀 줘 ㅋㅋ', '내 홈피는 냉무... 귀찮음 ㅋㅋ'],
      민수: ['파도타기 하다가 밤샘 ㅋㅋ', '일촌평 써달라는 애들 넘 많음 -_-'],
    },
    chime: ['나랑도 일촌 ㄱ? ^^', '파도타기로 놀러 갈게~'],
  },
  {
    id: 'music',
    match: /(노래|음악|가수|mp3|엠피|벨소리|앨범|뮤비)/i,
    lines: {
      영희: [{ t: '요즘 무슨 노래 들어? ^^', ask: 'music' }, '노래 들으면서 다이어리 쓰는 중~ 감성 충전 ^^'],
      '★별★': ['벨소리 바꿨는데 짱 좋음 ^^', { t: '{nick}님 홈피 BGM 뭐예염?', ask: 'music' }],
      철수: ['mp3 받다가 컴 느려짐 -_-', 'PC방 BGM이 짱임 ㅋㅋ'],
      민수: ['몰라 걍 아무 노래나 들음', 'mp3 플레이어 용량 꽉 참 OTL'],
    },
  },
  {
    id: 'school',
    match: /(숙제|학교|시험|셤|공부|학원|선생|쌤|성적|방학|과제|수행)/,
    lines: {
      민수: [{ t: '숙제 다 했음?', ask: 'homework' }, '내일 셤인데 채팅 중 ㅋㅋ 안습', '학원 땡땡이 치고 싶다...'],
      영희: ['열공해야 되는데 ㅠㅠ 채팅이 더 재밌어', { t: '{nick}님 숙제 했어? 나 아직 ㅠㅠ', ask: 'homework' }],
      철수: ['방학 언제 오냐 -_-', '셤 끝나면 PC방 ㄱㄱ'],
      '★별★': ['고딩 되면 더 바빠염... 지못미 ㅠㅠ', '열공하는 사람 완소 ^^'],
    },
    chime: ['나도 숙제 안 함 ㅋㅋ', '셤 얘기 금지 ㅠㅠ'],
  },
  {
    id: 'love',
    match: /(좋아하는\s?사람|짝사랑|고백|남친|여친|사귀|커플|소개팅|얼짱|훈남|훈녀|퀸카|킹카)/,
    lines: {
      '★별★': [{ t: '{nick}님 좋아하는 사람 있어염? 므흣', ask: 'like' }, '얼짱 카페 들어가면 훈남 많음 ㅋㅋ'],
      영희: ['고백 받고 싶다~ ♡', '짝사랑은 안습이야 ㅠㅠ', { t: '헐 {nick}님 좋아하는 사람 있어?? ^^', ask: 'like' }],
      철수: ['-_- 그런 거 관심 없음... 진짜임', '...아무 말도 안 했다'],
      민수: ['ㅋㅋ 사귄대요 사귄대요~', '커플 지옥 솔로 천국'],
    },
    chime: ['므흣 ㅋㅋ', '오오오~ ㅋㅋ'],
  },
  {
    id: 'food',
    match: /(배고|밥|라면|먹|떡볶이|치킨|피자|간식|과자|아이스크림)/,
    lines: {
      민수: ['라면 끓이는 중 ㅋㅋ 채팅하다 불음 OTL', { t: '뭐 먹음?', ask: 'food' }],
      철수: ['치킨 시켜줘 ㅠㅠ', 'PC방 컵라면이 진리'],
      영희: ['떡볶이 먹고 싶다~', { t: '{nick}님 저녁 뭐 먹었어? ^^', ask: 'food' }],
      '★별★': ['다이어트 중이라 안 먹어염... 몸짱 될 거임 ㅋㅋ'],
    },
  },
  {
    id: 'bored',
    match: /(심심|지루|할\s?게\s?없|놀자|놀아|ㅅㅅ해)/,
    lines: {
      철수: [{ t: '심심하면 겜 ㄱ?', ask: 'game' }],
      '★별★': ['심심할 땐 엽기 사진 보기~ 완전 웃김 ㅋㅋ'],
      영희: [{ t: '파도타기 ㄱㄱ ^^ {nick}님 홈피 있어?', ask: 'hompy' }],
      민수: ['나도 심심 ㅋㅋ 귀차니즘 발동', '눈팅이나 해야지'],
    },
  },
  {
    id: 'what',
    match: /(뭐\s?함|뭐\s?해|뭐하|머함|모함|뭐\s?하니)/,
    lines: {
      철수: [{ t: 'PC방에서 채팅 중 ㅋㅋ {nick}님은 뭐 함?', ask: 'what' }],
      영희: [{ t: '홈피 다이어리 쓰는 중~ {nick}님은 뭐 해?', ask: 'what' }],
      민수: ['숙제하기 싫어서 채팅함 ㅋㅋ', '눈팅 ㅇㅇ'],
      '★별★': ['얼짱 각도로 셀카 찍는 중이에염 ^^', { t: '엽기 사진 보는 중 ㅋㅋ {nick}님은염?', ask: 'what' }],
    },
  },
  {
    id: 'sad',
    match: /(ㅠ|ㅜ|슬퍼|우울|힘들|짜증|속상|otl|외로)/i,
    lines: {
      영희: ['헉 {nick}님 무슨 일 있어? ㅠㅠ', '토닥토닥 (__) 힘내~'],
      '★별★': ['지못미 ㅠㅠ 힘내염~', '안습... 제가 엽기 사진 보여줄게염 ㅋㅋ'],
      철수: ['힘내라 ㅋㅋ 겜 한판 하면 풀림', '안습 ㅠㅠ'],
      민수: ['ㅠㅠ 나도 우울함', '힘내 ㅇㅇ'],
    },
    chime: ['힘내염~', '토닥토닥 ^^'],
  },
  {
    id: 'compliment',
    match: /(귀엽|예쁘|이쁘|잘생|멋있|착하|최고|짱이|좋아해)/,
    lines: {
      '★별★': ['어머 므흣 ^^ 감솨~', '역시 보는 눈 있으시네염 ㅋㅋ'],
      영희: ['헤헤 고마워~ ♡', '{nick}님도 짱이야 ^^'],
      철수: ['ㅋㅋ 당연한 거 아님?', '-_-; 갑자기 왜 그래 ㅋㅋ'],
      민수: ['ㅋㅋ ㄳ', '...ㄳ'],
    },
  },
  {
    id: 'laugh',
    match: /(ㅋ|ㅎㅎ|웃기|엽기|웃겨)/,
    lines: { all: ['ㅋㅋㅋㅋㅋㅋ', 'ㅋㅋ 아 웃겨', '엽기다 ㅋㅋㅋ', 'ㅋㅋㅋ {nick}님 웃기다'] },
    chime: ['ㅋㅋㅋ', 'ㅋㅋ 공감'],
  },
  {
    id: 'surprise',
    match: /(헐|대박|허걱|ㄷㄷ|ㅎㄷㄷ|후덜덜|진짜\?|정말\?)/,
    lines: { all: ['헐 대박', 'ㅎㄷㄷ', '캡 짱이다 ㅋㅋ', '허걱... 진짜?', '대략 난감 ㅋㅋ'] },
  },
  {
    id: 'time',
    match: /(몇\s?시|시간|날씨|비\s?와|눈\s?와|추워|더워|졸려|졸리)/,
    lines: {
      민수: ['헉 벌써 이 시간? 엄마한테 혼남 ㅠㅠ', '졸려... 귀차니즘'],
      영희: ['비 오는 날엔 홈피 BGM 감성으로 바꿔야지~'],
      철수: ['시간 가는 줄 모름 ㅋㅋ 채팅 중독'],
      '★별★': ['밤샘하면 피부 안 좋아져염 ㅠㅠ'],
    },
  },
]

const FOLLOW_UPS: Record<FollowKey, { yes?: string[]; no?: string[]; any: string[] }> = {
  game: {
    yes: ['ㅇㅋ 그럼 PC방 3번 자리로 ㄱㄱ ㅋㅋ', '콜! 내가 방 만들게. 방제는 "초보만" ㅋㅋ'],
    no: ['ㅠㅠ 아 왜 같이 하자', '-_- 그럼 나 혼자 함'],
    any: ['ㅋㅋ 일단 접속하면 쪽지 ㄱ', '오 ㅇㅋ 나중에 한판 ㄱㄱ'],
  },
  age: {
    any: ['오~ 그렇구나 ^^ 반가워염', '헉 그럼 우리 친구 먹어도 됨? ㅋㅋ', 'ㅋㅋ 오 비슷하네'],
  },
  hompy: {
    yes: ['오 일촌 신청 ㄱ? ^^ 일촌명은 내가 정할게', '파도타기 하다 들를게~ 방명록 남길게 ^^'],
    no: ['헐 없어?? 요즘 그거 없으면 안습인데 ㅠㅠ', '빨리 만들어~ 내가 스킨 골라줄게 ^^'],
    any: ['오 이따 놀러 갈게 ^^', '완소 ^^ 업뎃하면 쪽지 줘~'],
  },
  music: {
    any: ['오 그 노래 BGM으로 해놔야겠다 ^^', '헐 나도 그거 좋아함!', '그거 도토리 몇 개였지... 지름신 강림 ㅋㅋ'],
  },
  homework: {
    yes: ['오 다 했음? 나 좀 보여줘 ㅠㅠ', '헐 대박 열공했네 ㅎㄷㄷ'],
    no: ['ㅋㅋ 동지 ㅋㅋㅋ', '나도 ㅋㅋ 내일 아침에 하자', '안습... 우리 같이 망하자 ㅋㅋ'],
    any: ['ㅋㅋ 숙제는 내일의 나에게...'],
  },
  food: {
    any: ['헐 맛있겠다 ㅠㅠ 나 라면 끓이러 감', '부럽... 배고파짐 ㅠㅠ', '오 그거 완소 메뉴 ^^'],
  },
  like: {
    yes: ['헐 누구누구?? 이니셜만 ㅋㅋ', '오오오 므흣 ㅋㅋ 고백 ㄱㄱ'],
    no: ['에이 거짓말 ㅋㅋ', '나도 없음... 안습 ㅠㅠ'],
    any: ['므흣 ㅋㅋ 비밀로 해줄게'],
  },
  what: {
    any: ['오 ㅋㅋ 그렇구나', '부럽... 난 엄마가 컴 끄래서 눈치 보는 중 ㅋㅋ', 'ㅋㅋ 나도 이따 그거 해야지'],
  },
  open: {
    yes: ['ㅇㅋ ㅋㅋ', '오 그렇구나 ^^'],
    no: ['헐 ㅋㅋ 그렇구나', 'ㅇㅋ ㅇㅋ'],
    any: ['오~ 그렇구나 ^^', 'ㅋㅋ ㅇㅋ', '헐 대박'],
  },
}

const FALLBACK_WORD = ['{word}? 그게 뭔데 ㅋㅋ', '오 {word} ㄷㄷ', '{word} 얘기 나도 끼워줘~', '{word} 완소 ^^', '헐 {word} 대박']
const FALLBACK = ['오~ 그렇구나 ^^', '-_-;', 'ㅋㅋ {nick}님 웃기다', '그거 일촌한테 들었음 ㅋㅋ', '대략 난감...', '헐 대박', 'ㅇㅇ 공감']
const CALLED = ['왜 불러 ㅋㅋ', 'ㅇ? 왜?', '부르셨어염? ^^', '나 여기 있음 ㅋㅋ']
const YES = /^(ㅇㅇ|ㅇㅋ|응|어|네|넹|웅|예|ㅇ|오키|좋아|ㄱㄱ|콜|그래|당연|있어|했어|했음|있음|ㅇㅇㅇ)/
const NO = /(ㄴㄴ|아니|싫어|노노|안\s?했|안\s?함|없어|없음|못\s?했|ㄴ)/

/* ------------------------------------------------------------------ */
/* 대답 생성                                                           */
/* ------------------------------------------------------------------ */

export type PlannedReply = { bot: Bot; text: string; delay: number }

/** 봇이 던진 질문 → 이어서 받을 주제 (세션 동안 기억) */
const askedTopics = new Map<string, FollowKey>()

const rand = <T,>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)]

function pickLine<T extends Line>(pool: T[], recent: Set<string>, vars: Record<string, string>) {
  const fresh = pool.filter((line) => !recent.has(render(line, vars).text))
  return render(rand(fresh.length ? fresh : pool), vars)
}

function render(line: Line, vars: Record<string, string>) {
  const raw = typeof line === 'string' ? line : line.t
  const text = raw.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? '')
  return { text, ask: typeof line === 'string' ? undefined : line.ask }
}

function keyword(text: string) {
  const words = text
    .replace(/[^가-힣a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length >= 2 && /[가-힣a-zA-Z]/.test(word) && !/^[ㄱ-ㅎㅏ-ㅣ]+$/.test(word))
    .map((word) => (word.length > 2 ? word.replace(/(은|는|이|가|을|를|도|에서|에|랑|하고|이랑|으로|로|요|임|야|이야)$/, '') : word))
  return words.sort((a, b) => b.length - a.length)[0]
}

const typingDelay = (text: string) => 700 + text.length * 70 + Math.random() * 700

export function planReplies(text: string, nick: string, history: ChatMessage[]): PlannedReply[] {
  const recent = new Set(history.slice(-20).map((m) => m.text))
  const lastBotMsg = [...history].reverse().find((m) => m.kind === 'bot')
  const lastSpeaker = lastBotMsg?.nickname as Bot | undefined
  const vars: Record<string, string> = { nick, word: keyword(text) ?? '' }
  const replies: PlannedReply[] = []
  const push = (bot: Bot, line: { text: string; ask?: FollowKey }) => {
    if (line.ask) askedTopics.set(line.text, line.ask)
    replies.push({ bot, text: line.text, delay: typingDelay(line.text) })
  }

  const called = CHAT_BOTS.find((bot) => BOT_CALLS[bot].test(text))
  const intent = INTENTS.find((entry) => entry.match.test(text))

  // 1) 봇이 방금 한 질문에 대한 대답이면 그 봇이 이어서 받는다
  const pendingTopic = lastBotMsg ? askedTopics.get(lastBotMsg.text) : undefined
  const startsNewTopic = intent && ['bye', 'greet', 'insult', 'bot'].includes(intent.id)
  if (pendingTopic && lastSpeaker && !called && !startsNewTopic && (!intent || ['laugh', 'surprise', 'sad'].includes(intent.id) || text.length <= 12)) {
    askedTopics.delete(lastBotMsg!.text)
    const follow = FOLLOW_UPS[pendingTopic]
    const trimmed = text.trim()
    const pool = NO.test(trimmed) && follow.no ? follow.no : YES.test(trimmed) && follow.yes ? follow.yes : follow.any
    push(lastSpeaker, pickLine(pool, recent, vars))
    if (Math.random() < 0.3) {
      const other = rand(CHAT_BOTS.filter((b) => b !== lastSpeaker))
      push(other, pickLine(['ㅋㅋㅋ', 'ㅋㅋ 둘이 잘 통하네', 'ㅇㅇ 나도'], recent, { ...vars, other: lastSpeaker }))
    }
    return replies
  }

  // 2) 대답할 봇 고르기: 이름 불림 > 그 주제를 좋아하는 봇 > 아무나(방금 말한 봇 제외)
  const specialists = intent ? CHAT_BOTS.filter((bot) => intent.lines[bot]?.length) : []
  const responder: Bot =
    called ?? (specialists.length ? rand(specialists) : rand(CHAT_BOTS.filter((b) => b !== lastSpeaker)))

  // 이름만 부르고 내용이 거의 없으면 "왜 불러"
  if (called && text.replace(BOT_CALLS[called], '').replace(/[\s야아님씨~!?.]/g, '').length < 2) {
    push(responder, pickLine(CALLED, recent, vars))
    return replies
  }

  let pool: Line[] | undefined = intent ? intent.lines[responder] ?? intent.lines.all : undefined
  if (!pool) {
    const generic: Line[] = /\?$/.test(text) ? [...FALLBACK, { t: '음... {nick}님은 어떻게 생각함?', ask: 'open' }] : FALLBACK
    pool = vars.word && Math.random() < 0.6 ? FALLBACK_WORD : generic
  }
  push(responder, pickLine(pool, recent, vars))

  // 3) 가끔 다른 봇이 끼어들어 맞장구
  const chimeChance = intent?.chime ? 0.55 : 0.25
  if (Math.random() < chimeChance) {
    const other = rand(CHAT_BOTS.filter((b) => b !== responder))
    const ownLines = intent?.lines[other]
    const chimePool: Line[] = intent?.chime ?? (ownLines?.length ? ownLines : ['ㅋㅋ 공감', 'ㅇㅇ 나도', '{other} 말이 맞음 ㅋㅋ'])
    push(other, pickLine(chimePool, recent, { ...vars, other: responder }))
  }
  return replies
}

/* ------------------------------------------------------------------ */
/* 사용자가 조용할 때 봇끼리 나누는 대화                                   */
/* ------------------------------------------------------------------ */

export const IDLE_SCENES: [Bot, string][][] = [
  [
    ['철수', '님들 나 오늘 PC방에서 렙업 2번 함 ㅋㅋ'],
    ['★별★', '오 캡 짱이다 ^^'],
    ['민수', '난 숙제 2장 함... OTL'],
  ],
  [
    ['영희', '홈피 스킨 바꿨는데 놀러 와~ ^^'],
    ['★별★', '파도타기로 갈게염~ 방명록 남길게 ♡'],
    ['철수', '도토리 남으면 나 좀 ㅋㅋ'],
    ['영희', '즐 ㅋㅋㅋ'],
  ],
  [
    ['민수', '아 엄마가 컴 그만하래 ㅠㅠ'],
    ['철수', '안습 ㅋㅋ 5분만 더 ㄱㄱ'],
    ['민수', '그러다 진짜 강퇴당함... 집에서'],
  ],
  [
    ['★별★', '얼짱 카페에 사진 올렸는데 댓글 100개 달림 ㅋㅋ'],
    ['영희', '헐 대박 ㅎㄷㄷ'],
    ['철수', '-_-; 얼짱 각도 반칙임'],
    ['★별★', '므흣 ^^'],
  ],
  [
    ['철수', '근데 님들 눈팅만 하는 사람 누구임? ㅋㅋ'],
    ['민수', 'ㅋㅋ 나 아님'],
    ['영희', '눈팅 말고 같이 얘기해요~ ^^'],
  ],
  [
    ['영희', '오늘 다이어리에 뭐 쓰지... 감성 충전 필요 ㅠㅠ'],
    ['★별★', '비 오는 날 BGM 깔고 쓰면 짱이에염'],
    ['민수', '난 귀차니즘이라 다이어리 냉무 ㅋㅋ'],
  ],
  [
    ['민수', '내일 셤 범위 아는 사람?'],
    ['영희', '3단원까지래~ 열공해 ^^'],
    ['민수', '지못미 나 자신... ㅠㅠ'],
  ],
  [
    ['★별★', '지름신 강림해서 도토리 다 씀 ㅠㅠ'],
    ['철수', 'ㅋㅋㅋ 안습'],
    ['영희', '그래서 BGM 뭐 샀어? ^^'],
    ['★별★', '비밀이에염~ 홈피 와서 들어봐염 ㅋㅋ'],
  ],
]
