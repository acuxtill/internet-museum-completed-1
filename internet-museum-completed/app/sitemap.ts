import type { MetadataRoute } from 'next'

import { BLOG_POSTS } from '@/lib/data/blog'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://internetmuseum.kr'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '/',
    '/2026',
    '/archive',
    '/blog',
    '/chat',
    '/ending',
    '/games',
    '/homepage',
    '/memory',
    '/music',
    '/pc-communication',
    '/timeline',
    '/ucc',
    '/village',
  ]

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
  }))

  return [...staticRoutes.map((route) => ({ url: `${SITE_URL}${route}` })), ...blogRoutes]
}
