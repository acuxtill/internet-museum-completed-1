import type { MetadataRoute } from 'next'

import { BLOG_POSTS } from '@/lib/data/blog'
import { parseBlogDate, SITE_URL } from '@/lib/site'

const STATIC_ROUTES = [
  '/2026',
  '/archive',
  '/blog',
  '/chat',
  '/ending',
  '/family',
  '/games',
  '/homepage',
  '/memory',
  '/music',
  '/pc-communication',
  '/privacy',
  '/timeline',
  '/ucc',
  '/village',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  return [
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    ...STATIC_ROUTES.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...BLOG_POSTS.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: parseBlogDate(post.date),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ]
}
