import type { Metadata } from 'next'
import { BrowserShell } from '@/components/browser-shell'
import { BlogList } from '@/components/blog/blog-simulation'

export const metadata: Metadata = { title: 'BLOG — 404: INTERNET NOT FOUND' }

export default function Page() {
  return (
    <BrowserShell title="하늘이의 비밀 일기장">
      <BlogList />
    </BrowserShell>
  )
}
