import type { Metadata } from 'next'
import { BrowserShell } from '@/components/browser-shell'
import { GameZone } from '@/components/games/game-zone'

export const metadata: Metadata = { title: 'GAME ZONE — 404: INTERNET NOT FOUND' }

export default function Page() {
  return (
    <BrowserShell title="GAME ZONE - 플래시 게임 천국">
      <GameZone />
    </BrowserShell>
  )
}
