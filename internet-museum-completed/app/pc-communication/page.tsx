import type { Metadata } from 'next'
import { BrowserShell } from '@/components/browser-shell'
import { PcPage } from '@/components/museum/pc-page'
export const metadata: Metadata = { title: 'PC COMMUNICATION — 404: INTERNET NOT FOUND' }
export default function Page() { return <BrowserShell title="01410 PC COMMUNICATION"><PcPage /></BrowserShell> }
