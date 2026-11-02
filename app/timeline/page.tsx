import type { Metadata } from 'next'
import { BrowserShell } from '@/components/browser-shell'
import { TimelinePage } from '@/components/museum/timeline-page'
export const metadata: Metadata = { title: 'TIMELINE — 404: INTERNET NOT FOUND' }
export default function Page() { return <BrowserShell title="INTERNET TIMELINE"><TimelinePage /></BrowserShell> }
