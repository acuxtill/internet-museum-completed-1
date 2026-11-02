import type { Metadata } from 'next'
import { InternetVillage } from '@/components/village/internet-village'

export const metadata: Metadata = { title: 'INTERNET VILLAGE — 404: INTERNET NOT FOUND' }

export default function Page() {
  return <InternetVillage />
}
