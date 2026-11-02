import type { Metadata } from 'next'
import { BrowserShell } from '@/components/browser-shell'
import { MemoryPage } from '@/components/museum/memory-page'
export const metadata: Metadata = { title: 'MEMORY — 404: INTERNET NOT FOUND' }
export default function Page() { return <BrowserShell title="MEMORY PROFILE"><MemoryPage /></BrowserShell> }
