import type { Metadata } from 'next'
import { BrowserShell } from '@/components/browser-shell'
import { ChatRoom } from '@/components/chat/chat-room'

export const metadata: Metadata = { title: 'CHAT ROOM — 404: INTERNET NOT FOUND' }

export default function Page() {
  return (
    <BrowserShell title="자유 채팅방">
      <ChatRoom />
    </BrowserShell>
  )
}
