import type { Metadata } from 'next'
import { BrowserShell } from '@/components/browser-shell'
import { FAMILY_SITES } from '@/lib/data/family-sites'

export const metadata: Metadata = { title: 'FAMILY SITE — 404: INTERNET NOT FOUND' }

export default function Page() {
  return (
    <BrowserShell title="FAMILY SITE">
      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <h1 className="font-pixel text-3xl text-phosphor">FAMILY SITE</h1>
        <p className="mt-2 text-foreground/70">함께 만들고 있는 친구 사이트들입니다. 카드를 누르면 새 탭에서 열립니다.</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FAMILY_SITES.map((site) => (
            <li key={site.url}>
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col border-2 border-[#2b322d] bg-black p-4 transition-colors hover:border-phosphor"
              >
                <span className={/[가-힣]/.test(site.name) ? 'font-pixel text-xl text-phosphor' : 'font-pixel text-2xl text-phosphor'}>{site.name}</span>
                <span className="mt-2 flex-1 leading-6 text-foreground/80">{site.description}</span>
                <span className="mt-3 truncate font-pixel text-base text-foreground/50 group-hover:text-phosphor">
                  {site.url.replace(/^https?:\/\//, '')} ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </BrowserShell>
  )
}
