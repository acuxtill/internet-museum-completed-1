import { BLOG_POSTS } from '@/lib/data/blog'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://internetmuseum.kr'

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

const parseBlogDate = (value: string) => {
  const normalized = value.replace(/\./g, '-')
  const date = new Date(normalized)
  return Number.isNaN(date.getTime()) ? new Date() : date
}

export async function GET() {
  const items = BLOG_POSTS.map((post) => {
    const pubDate = parseBlogDate(post.date).toUTCString()
    const description = escapeXml(post.body.join(' '))
    const link = `${SITE_URL}/blog/${post.slug}`

    return `
      <item>
        <title>${escapeXml(post.title)}</title>
        <link>${escapeXml(link)}</link>
        <guid>${escapeXml(link)}</guid>
        <pubDate>${pubDate}</pubDate>
        <description>${description}</description>
      </item>`
  }).join('')

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0">
    <channel>
      <title>${escapeXml('404: INTERNET NOT FOUND — 사라진 인터넷 박물관')}</title>
      <link>${escapeXml(SITE_URL)}</link>
      <description>${escapeXml('인터넷은 사라지지 않았지만, 우리가 사용하던 인터넷은 사라졌다.')}</description>
      <language>ko-kr</language>
      ${items}
    </channel>
  </rss>`

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
