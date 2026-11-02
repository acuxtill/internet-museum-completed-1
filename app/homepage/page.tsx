import type { Metadata } from 'next'
import { BrowserShell } from '@/components/browser-shell'
import { HomepageSimulation } from '@/components/homepage/homepage-simulation'

export const metadata: Metadata = { title: 'PERSONAL HOMEPAGE — 404: INTERNET NOT FOUND' }

export default function Page() {
  return (
    <BrowserShell title="☆하늘빛소녀☆의 홈페이지">
      <HomepageSimulation />
    </BrowserShell>
  )
}
