export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.internetmuseum.kr').replace(/\/$/, '')

export const SITE_TITLE = '404: INTERNET NOT FOUND — 사라진 인터넷 박물관'

export const SITE_DESCRIPTION =
  '인터넷은 사라지지 않았지만, 우리가 사용하던 인터넷은 사라졌다. 개인 홈페이지, 채팅방, 블로그, 플래시 게임, MP3까지 — 2000년대 인터넷을 직접 체험하는 인터랙티브 박물관.'

// Blog dates are written as "2005.04.17" and interpreted in KST.
export const parseBlogDate = (value: string) => {
  const date = new Date(`${value.replace(/\./g, '-')}T00:00:00+09:00`)
  return Number.isNaN(date.getTime()) ? new Date() : date
}

/** 부팅(접속) 연출을 본 적 있는지 기억하는 localStorage 키 (첫 페이지의 건너뛰기 스크립트와 bootSeenStore가 함께 쓴다) */
export const BOOT_SEEN_KEY = 'inf:boot-seen:v1'
