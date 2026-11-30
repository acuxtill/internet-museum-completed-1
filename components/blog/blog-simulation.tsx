'use client'

import Link from 'next/link'
import { useState, type FormEvent, type ReactNode } from 'react'
import { discover, useDiscoverOnMount } from '@/lib/archive-store'
import { BLOG, BLOG_POSTS, type BlogPost } from '@/lib/data/blog'
import { makeId, usePersistentStore } from '@/lib/persistent-store'
import { blogCommentStore } from '@/lib/stores'

function formatDate(iso: string) {
  const date = new Date(iso)
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${date.getFullYear()}/${pad(date.getMonth() + 1)}/${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function BlogFrame({ children }: { children: ReactNode }) {
  const [comments] = usePersistentStore(blogCommentStore)
  const userCommentCount = Object.values(comments).reduce((sum, list) => sum + list.length, 0)
  return (
    <div className="min-h-full bg-[#ece6d6] p-2 font-mono text-[#3b2f22] sm:p-6">
      <div className="mx-auto max-w-4xl border border-[#b9ab8c] bg-[#fbf8ef]">
        <header className="border-b-4 border-[#5b8c3a] bg-[#fffdf6] px-4 py-5">
          <Link href="/blog" className="inline-block outline-none">
            <p className="text-xs tracking-widest text-[#5b8c3a]">http://blog.internet-museum.co.kr/{BLOG.owner}</p>
            <p className="mt-1 text-2xl font-bold text-[#2f4a1d] sm:text-3xl">{BLOG.title}</p>
          </Link>
          <p className="mt-1 text-sm text-[#7a6a52]">{BLOG.subtitle}</p>
        </header>
        <div className="grid md:grid-cols-[1fr_200px]">
          <div className="min-w-0 p-3 sm:p-5">{children}</div>
          <aside className="space-y-4 border-t border-[#d8ccb0] bg-[#f5efdf] p-4 text-sm md:border-l md:border-t-0" aria-label="블로그 정보">
            <div>
              <p className="border-b border-[#b9ab8c] pb-1 text-xs font-bold text-[#5b8c3a]">CATEGORY</p>
              <ul className="mt-1 space-y-0.5">
                {BLOG.categories.map((category, index) => (
                  <li key={category}>
                    · {category}{' '}
                    <span className="text-[#a08c6a]">
                      ({index === 0 ? BLOG_POSTS.length : BLOG_POSTS.filter((post) => post.category === category).length})
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="border-b border-[#b9ab8c] pb-1 text-xs font-bold text-[#5b8c3a]">RECENT POSTS</p>
              <ul className="mt-1 md:space-y-1">
                {[...BLOG_POSTS].reverse().map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className="inline-block py-1.5 hover:text-[#2f4a1d] hover:underline md:py-0">
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-[#b9ab8c] bg-[#fffdf6] p-2 text-center text-xs">
              <p>
                TODAY <span className="font-bold text-[#c0392b]">12</span> · TOTAL <span className="font-bold">3,{String(482 + userCommentCount).padStart(3, '0')}</span>
              </p>
              <p className="mt-1 text-[#a08c6a]">since 2005.03.01</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

export function BlogList() {
  useDiscoverOnMount('blog')
  const [comments] = usePersistentStore(blogCommentStore)
  const posts = [...BLOG_POSTS].reverse()
  return (
    <BlogFrame>
      <h1 className="border-b-2 border-[#5b8c3a] pb-1 text-lg font-bold text-[#2f4a1d]">전체보기 ({posts.length})</h1>
      <ul className="mt-3 divide-y divide-dashed divide-[#d8ccb0]">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="group flex min-h-14 flex-col gap-1 py-3 sm:flex-row sm:items-center sm:gap-3">
              <span className="font-pixel text-xl leading-none text-[#5b8c3a]">[{post.date}]</span>
              <span className="flex-1 font-bold group-hover:underline">{post.title}</span>
              <span className="text-xs text-[#a08c6a]">
                댓글 {post.comments.length + (comments[post.slug]?.length ?? 0)} · 조회 {post.views}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 border border-dashed border-[#b9ab8c] p-3 text-center text-xs text-[#7a6a52]">
        이웃 추가 하실 분은 방명록에 글 남겨주세요~ 서로이웃 환영 ^^
      </p>
    </BlogFrame>
  )
}

export function BlogPostView({ post }: { post: BlogPost }) {
  useDiscoverOnMount('blog', 'blog-post')
  const [store, setStore] = usePersistentStore(blogCommentStore)
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const userComments = store[post.slug] ?? []
  const comments = [...post.comments, ...userComments]
  const index = BLOG_POSTS.findIndex((item) => item.slug === post.slug)
  const prev = BLOG_POSTS[index - 1]
  const next = BLOG_POSTS[index + 1]

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim() || !text.trim()) {
      setError('이름과 댓글을 입력해 주세요.')
      return
    }
    setStore((prevStore) => ({
      ...prevStore,
      [post.slug]: [
        ...(prevStore[post.slug] ?? []),
        { id: makeId(), name: name.trim().slice(0, 16), text: text.trim().slice(0, 300), createdAt: new Date().toISOString() },
      ],
    }))
    setText('')
    setError('')
    discover('blog-comment')
  }

  const remove = (id: string) =>
    setStore((prevStore) => ({ ...prevStore, [post.slug]: (prevStore[post.slug] ?? []).filter((comment) => comment.id !== id) }))

  return (
    <BlogFrame>
      <article>
        <header className="border-b-2 border-[#5b8c3a] pb-2">
          <p className="text-xs text-[#5b8c3a]">{post.category}</p>
          <h1 className="text-xl font-bold text-[#2f4a1d] sm:text-2xl">{post.title}</h1>
          <p className="mt-1 text-xs text-[#a08c6a]">
            {post.date} | 날씨: {post.weather} | 기분: {post.mood} | 조회 {post.views}
          </p>
        </header>
        <div className="space-y-4 py-5 text-[15px] leading-loose">
          {post.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="text-xs text-[#5b8c3a]">
          TAG: {post.tags.map((tag) => `#${tag}`).join(' ')}
        </p>
        <div className="mt-3 flex flex-wrap gap-2 border-y border-dashed border-[#d8ccb0] py-2 text-xs text-[#7a6a52]">
          <span>스크랩 3</span>
          <span>·</span>
          <span>공감 {7 + userComments.length}</span>
          <span>·</span>
          <span>엮인글 0</span>
        </div>
      </article>

      <section className="mt-5" aria-labelledby="comments-heading">
        <h2 id="comments-heading" className="text-sm font-bold text-[#2f4a1d]">
          댓글 {comments.length}
        </h2>
        <ul className="mt-2 space-y-2">
          {comments.map((comment) => {
            const own = userComments.some((item) => item.id === comment.id)
            return (
              <li key={comment.id} className="border-l-4 border-[#c9d9b7] bg-[#fffdf6] px-3 py-2 text-sm">
                <p className="flex flex-wrap items-center gap-2 text-xs text-[#7a6a52]">
                  <span className="font-bold text-[#3b2f22]">{comment.name}</span>
                  <time dateTime={comment.createdAt}>{formatDate(comment.createdAt)}</time>
                  {own && (
                    <button type="button" onClick={() => remove(comment.id)} className="min-h-6 text-[#c0392b] underline" aria-label={`${comment.name}님의 댓글 삭제`}>
                      삭제
                    </button>
                  )}
                </p>
                <p className="mt-0.5 whitespace-pre-wrap break-words">{comment.text}</p>
              </li>
            )
          })}
        </ul>

        <form onSubmit={onSubmit} className="mt-3 border border-[#b9ab8c] bg-[#f5efdf] p-3" aria-label="댓글 쓰기">
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="sr-only" htmlFor="comment-name">
              이름
            </label>
            <input
              id="comment-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={16}
              placeholder="이름"
              className="min-h-10 border border-[#b9ab8c] bg-white px-2 text-sm text-black outline-none focus:border-[#5b8c3a] sm:w-32"
            />
            <label className="sr-only" htmlFor="comment-text">
              댓글
            </label>
            <textarea
              id="comment-text"
              value={text}
              onChange={(event) => setText(event.target.value)}
              maxLength={300}
              rows={2}
              placeholder="댓글을 남겨주세요 ^^"
              className="min-h-10 flex-1 resize-none border border-[#b9ab8c] bg-white px-2 py-1 text-sm text-black outline-none focus:border-[#5b8c3a]"
            />
            <button type="submit" className="min-h-10 bg-[#5b8c3a] px-4 text-sm font-bold text-white hover:bg-[#2f4a1d]">
              등록
            </button>
          </div>
          <p role="alert" className="mt-1 text-xs text-[#c0392b]">
            {error}
          </p>
        </form>
      </section>

      <nav className="mt-6 flex justify-between gap-2 text-sm" aria-label="이전/다음 글">
        {prev ? (
          <Link href={`/blog/${prev.slug}`} className="min-h-10 py-2 hover:underline">
            ◀ {prev.title}
          </Link>
        ) : (
          <span />
        )}
        <Link href="/blog" className="min-h-10 py-2 font-bold text-[#5b8c3a] hover:underline">
          목록
        </Link>
        {next ? (
          <Link href={`/blog/${next.slug}`} className="min-h-10 py-2 text-right hover:underline">
            {next.title} ▶
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </BlogFrame>
  )
}
