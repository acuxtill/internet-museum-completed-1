import { BootReadme } from '@/components/boot-readme'
import { BootScreen } from '@/components/boot-screen'
import { BOOT_SEEN_KEY } from '@/lib/site'

/**
 * 접속 연출을 이미 본 사람은 화면이 그려지기 전에 바로 마을로 보낸다.
 * (브라우저 저장소를 보는 것이라 검색 엔진은 항상 이 페이지의 본문을 그대로 본다. /?boot 로 들어오면 다시 볼 수 있다)
 */
const SKIP_BOOT = `try{if(localStorage.getItem(${JSON.stringify(BOOT_SEEN_KEY)})==='true'&&!/[?&]boot\\b/.test(location.search))location.replace('/village')}catch(e){}`

export default function Page() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SKIP_BOOT }} />
      <BootScreen />
      <BootReadme />
    </>
  )
}
