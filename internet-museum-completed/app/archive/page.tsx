import type { Metadata } from 'next'
import { BrowserShell } from '@/components/browser-shell'
import { ArchivePage } from '@/components/museum/archive-page'
export const metadata: Metadata = { title: 'ARCHIVE — 404: INTERNET NOT FOUND' }
export default function Page() { return <BrowserShell title="YOUR ARCHIVE"><ArchivePage /></BrowserShell> }
