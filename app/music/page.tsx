import type { Metadata } from 'next'
import { BrowserShell } from '@/components/browser-shell'
import { MusicPage } from '@/components/museum/music-page'
export const metadata: Metadata = { title: 'MUSIC — 404: INTERNET NOT FOUND' }
export default function Page() { return <BrowserShell title="MP3 PLAYER"><MusicPage /></BrowserShell> }
