import { BLOG, BLOG_POSTS } from '@/lib/data/blog'
import { parseBlogDate, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '@/lib/site'

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

export async function GET() {
  const posts = [...BLOG_POSTS].sort((a, b) => parseBlogDate(b.date).getTime() - parseBlogDate(a.date).getTime())
  const lastBuildDate = posts.length ? parseBlogDate(posts[0].date).toUTCString() : new Date().toUTCString()

  const items = posts
    .map((post) => {
      const link = `${SITE_URL}/blog/${post.slug}`
      const categories = [post.category, ...post.tags]
        .map((category) => `\n      <category>${escapeXml(category)}</category>`)
        .join('')

      return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${parseBlogDate(post.date).toUTCString()}</pubDate>
      <dc:creator>${escapeXml(BLOG.owner)}</dc:creator>${categories}
      <description>${escapeXml(post.body.join(' '))}</description>
    </item>`
    })
    .join('')

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(SITE_TITLE)}</title>
    <link>${escapeXml(SITE_URL)}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>ko-kr</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${escapeXml(`${SITE_URL}/rss.xml`)}" rel="self" type="application/rss+xml" />${items}
  </channel>
</rss>`

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
