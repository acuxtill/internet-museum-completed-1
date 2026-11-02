import type { Metadata } from 'next'
import { BrowserShell } from '@/components/browser-shell'
import { UccPage } from '@/components/museum/ucc-page'
export const metadata: Metadata = { title: 'UCC — 404: INTERNET NOT FOUND' }
export default function Page() { return <BrowserShell title="UCC TV"><UccPage /></BrowserShell> }
