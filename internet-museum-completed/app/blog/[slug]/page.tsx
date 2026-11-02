import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BrowserShell } from '@/components/browser-shell'
import { BlogPostView } from '@/components/blog/blog-simulation'
import { BLOG_POSTS, getPost } from '@/lib/data/blog'

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  return { title: post ? `${post.title} — BLOG` : 'BLOG' }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()
  return (
    <BrowserShell title={post.title}>
      <BlogPostView post={post} />
    </BrowserShell>
  )
}
