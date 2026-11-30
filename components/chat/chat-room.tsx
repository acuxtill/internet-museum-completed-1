'use client'

import { Fragment, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Send, Trash2 } from 'lucide-react'
import { discover, useDiscoverOnMount } from '@/lib/archive-store'
import { CHAT_BOTS, IDLE_SCENES, SEED_CHAT, SLANG, SLANG_PATTERN, planReplies } from '@/lib/data/chat'
import { makeId, usePersistentStore } from '@/lib/persistent-store'
import { chatNicknameStore, chatStore, type ChatMessage } from '@/lib/stores'
import { cn } from '@/lib/utils'

const NICK_COLORS = ['text-phosphor', 'text-aqua', 'text-warn', 'text-win-light', 'text-error']
const colorFor = (name: string) => NICK_COLORS[[...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % NICK_COLORS.length]

function SlangTerm({ term }: { term: string }) {
  const [open, setOpen] = useState(false)
  const id = `slang-${term}`
  const show = () => {
    setOpen(true)
    discover('internet-slang')
  }
  return (
    <span className="relative inline-block">
      <button
        type="button"
        className="underline decoration-warn decoration-dotted underline-offset-4 hover:text-warn focus-visible:text-warn"
        aria-describedby={open ? id : undefined}
        aria-expanded={open}
        onClick={() => (open ? setOpen(false) : show())}
        onMouseEnter={show}
        onMouseLeave={() => setOpen(false)}
        onBlur={() => setOpen(false)}
      >
        {term}
      </button>
      {open && (
        <span
          id={id}
          role="tooltip"
          className="absolute bottom-full left-0 z-20 mb-2 block w-56 border-2 border-warn bg-black p-2 font-mono text-xs leading-relaxed text-foreground"
        >
          <span className="block font-pixel text-lg leading-none text-warn">{term}</span>
          {`"${SLANG[term]}"`}
        </span>
      )}
    </span>
  )
}

function MessageText({ text }: { text: string }) {
  const parts = text.split(SLANG_PATTERN)
  return (
    <>
      {parts.map((part, index) =>
        Object.hasOwn(SLANG, part) ? <SlangTerm key={index} term={part} /> : <Fragment key={index}>{part}</Fragment>,
      )}
    </>
  )
}

function MessageRow({ message, own }: { message: ChatMessage; own: boolean }) {
  if (message.kind === 'system') {
    return <li className="py-1 text-center font-pixel text-lg text-warn/90">{`*** ${message.text} ***`}</li>
  }
  return (
    <li className={cn('flex md:block', own ? 'justify-end' : 'justify-start')}>
      <p
        className={cn(
          'max-w-[85%] break-words px-3 py-2 text-[15px] leading-relaxed md:max-w-none md:border-0 md:bg-transparent md:px-0 md:py-0.5',
          own ? 'border border-phosphor/40 bg-phosphor/10' : 'border border-[#2b322d] bg-crt-2',
        )}
      >
        <span className={cn('mb-0.5 block font-pixel text-lg leading-none md:inline md:text-[15px] md:font-mono md:font-bold', colorFor(message.nickname))}>
          {message.nickname}
          <span className="hidden md:inline"> : </span>
        </span>
        <span className="text-foreground">
          <MessageText text={message.text} />
        </span>
      </p>
    </li>
  )
}

export function ChatRoom() {
  useDiscoverOnMount('chat-room')
  const [messages, setMessages] = usePersistentStore(chatStore)
  const [nickname, setNickname] = usePersistentStore(chatNicknameStore)
  const [draft, setDraft] = useState('')
  const [error, setError] = useState('')
  const [typing, setTyping] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])

  const all = [...SEED_CHAT, ...messages]

  useEffect(() => {
    const list = listRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [all.length, typing])

  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach((id) => window.clearTimeout(id))
  }, [])

  const lastActivity = useRef(Date.now())
  const busyUntil = useRef(0)

  /** 봇 대사들을 순서대로 "입력 중..." → 메시지로 내보낸다. */
  const playLines = (lines: { bot: string; text: string; delay: number }[]) => {
    let at = Math.max(0, busyUntil.current - Date.now())
    lines.forEach((line, index) => {
      const start = at + (index === 0 ? 400 : 600)
      at = start + line.delay
      timers.current.push(window.setTimeout(() => setTyping(line.bot), start))
      timers.current.push(
        window.setTimeout(() => {
          setTyping(null)
          setMessages((prev) =>
            [...prev, { id: makeId(), nickname: line.bot, text: line.text, createdAt: new Date().toISOString(), kind: 'bot' as const }].slice(-120),
          )
        }, at),
      )
    })
    busyUntil.current = Date.now() + at
  }

  // 사용자가 한동안 조용하면 봇들끼리 수다를 떤다 (방문당 최대 3번)
  useEffect(() => {
    const order = [...IDLE_SCENES].sort(() => Math.random() - 0.5)
    let played = 0
    const id = window.setInterval(() => {
      if (played >= 3 || document.hidden) return
      if (Date.now() - lastActivity.current < 30000 || Date.now() < busyUntil.current) return
      const scene = order[played % order.length]
      played += 1
      lastActivity.current = Date.now()
      playLines(scene.map(([bot, text]) => ({ bot, text, delay: 900 + text.length * 60 })))
    }, 5000)
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const send = (event?: FormEvent) => {
    event?.preventDefault()
    const nick = nickname.trim()
    const text = draft.trim()
    if (!nick) {
      setError('닉네임을 먼저 입력하세요.')
      return
    }
    if (!text) return
    setError('')
    const userMessage: ChatMessage = { id: makeId(), nickname: nick.slice(0, 12), text: text.slice(0, 200), createdAt: new Date().toISOString(), kind: 'user' }
    setMessages((prev) => [...prev, userMessage].slice(-120))
    setDraft('')
    discover('chat-message')
    lastActivity.current = Date.now()

    playLines(planReplies(userMessage.text, userMessage.nickname, [...all, userMessage]))
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && (event.nativeEvent.isComposing || event.keyCode === 229)) event.preventDefault()
  }

  const users = Array.from(new Set([...CHAT_BOTS, ...(nickname.trim() ? [nickname.trim()] : [])]))

  return (
    <div className="flex h-[calc(100dvh-10.5rem)] min-h-[480px] flex-col p-2 sm:h-[calc(100dvh-14rem)] sm:p-4">
      <div className="flex min-h-0 flex-1 flex-col border-2 border-phosphor/60 bg-black">
        <div className="flex items-center justify-between gap-2 border-b-2 border-dashed border-phosphor/60 px-3 py-2">
          <h1 className="glow whitespace-nowrap font-pixel text-2xl leading-none text-phosphor sm:text-3xl">
            <span className="hidden sm:inline">{'== '}</span>자유 채팅방<span className="hidden sm:inline">{' =='}</span>
          </h1>
          <p className="whitespace-nowrap font-pixel text-base text-foreground/60 sm:text-lg">
            방장: 철수 | {users.length}명
          </p>
        </div>

        <div className="flex min-h-0 flex-1">
          <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto px-3 py-3" aria-live="polite" aria-label="채팅 메시지">
            <ul className="space-y-2 md:space-y-0">
              {all.map((message) => (
                <MessageRow key={message.id} message={message} own={message.kind === 'user'} />
              ))}
            </ul>
            {typing && <p className="mt-2 font-pixel text-lg text-foreground/50">{typing}님이 입력 중...</p>}
          </div>
          <aside className="hidden w-40 shrink-0 border-l-2 border-dashed border-phosphor/60 p-3 md:block" aria-label="접속자 목록">
            <p className="font-pixel text-lg text-foreground/60">접속자</p>
            <ul className="mt-1 space-y-0.5 text-sm">
              {users.map((user) => (
                <li key={user} className={colorFor(user)}>
                  ● {user}
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <form onSubmit={send} className="border-t-2 border-dashed border-phosphor/60 p-2 sm:p-3">
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="flex items-center gap-2 font-pixel text-lg text-foreground/70 sm:w-56">
              <span className="shrink-0">닉네임:</span>
              <input
                value={nickname}
                onChange={(event) => setNickname(event.target.value)}
                maxLength={12}
                autoComplete="nickname"
                enterKeyHint="next"
                placeholder="____________"
                className="min-h-11 w-full min-w-0 border border-[#3a443d] bg-crt px-2 font-mono text-sm text-phosphor outline-none focus:border-phosphor"
              />
            </label>
            <div className="flex flex-1 gap-2">
              <label className="sr-only" htmlFor="chat-message">
                메시지
              </label>
              <input
                id="chat-message"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={onKeyDown}
                maxLength={200}
                autoComplete="off"
                enterKeyHint="send"
                placeholder="메시지: ㅎㅇ 님들 뭐함?"
                className="min-h-11 w-full min-w-0 border border-[#3a443d] bg-crt px-2 font-mono text-sm text-foreground outline-none focus:border-phosphor"
              />
              <button
                type="submit"
                className="flex min-h-11 shrink-0 items-center gap-1.5 border-2 border-phosphor px-4 font-pixel text-xl text-phosphor hover:bg-phosphor hover:text-black"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                SEND
              </button>
            </div>
          </div>
          <div className="mt-1 flex items-center justify-between gap-2">
            <p role="alert" className="font-pixel text-lg text-error">
              {error}
            </p>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => setMessages([])}
                className="flex min-h-9 items-center gap-1 px-2 font-pixel text-base text-foreground/50 hover:text-error"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                대화 기록 지우기
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
