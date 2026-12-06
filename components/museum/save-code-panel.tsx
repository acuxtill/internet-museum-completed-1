'use client'

import { useState, type FormEvent } from 'react'
import { archiveStore, useArchive } from '@/lib/archive-store'
import { usePersistentStore } from '@/lib/persistent-store'
import { decodeSave, encodeSave, type SaveData } from '@/lib/save-code'
import { bootSeenStore, endingStore, memoryStore, profileStore, welcomeNoteStore } from '@/lib/stores'

/** 옛날 게임의 비밀번호처럼: 지금 기록을 코드로 받아 두고, 다른 기기에서 코드를 넣어 이어하기 */
export function SaveCodePanel() {
  const { ids, count } = useArchive()
  const [period] = usePersistentStore(memoryStore)
  const [ending] = usePersistentStore(endingStore)
  const [profile] = usePersistentStore(profileStore)
  const code = encodeSave({ ids, period, endingSeen: ending.seen, avatar: profile.avatar })

  const [copied, setCopied] = useState(false)
  const [input, setInput] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState<SaveData | null>(null)
  const [done, setDone] = useState('')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const check = (event: FormEvent) => {
    event.preventDefault()
    setDone('')
    const data = decodeSave(input)
    if (!data) {
      setPending(null)
      setError('코드가 맞지 않아요. 한 글자씩 다시 확인해 주세요.')
      return
    }
    setError('')
    setPending(data)
  }

  const load = () => {
    if (!pending) return
    archiveStore.set(pending.ids)
    memoryStore.set(pending.period)
    endingStore.set({ seen: pending.endingSeen })
    profileStore.set((prev) => ({ ...prev, avatar: pending.avatar }))
    bootSeenStore.set(true)
    welcomeNoteStore.set(true)
    setDone(`LOAD OK — 기록 ${pending.ids.length}개를 불러왔어요.`)
    setPending(null)
    setInput('')
  }

  return (
    <section id="save" aria-labelledby="save-title" className="scroll-mt-4 border border-aqua/40 bg-crt p-3 font-pixel">
      <h2 id="save-title" className="text-xl text-aqua">
        SAVE CODE <span className="text-base text-foreground/50">이어하기 비밀번호</span>
      </h2>
      <p className="mt-1 font-sans text-sm leading-6 text-foreground/65 [word-break:keep-all]">
        다른 기기에서 이 코드를 넣으면 지금 기록({count}개)과 배지, 픽셀 캐릭터를 그대로 이어서 할 수 있어요.
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <output className="glow border border-phosphor/50 bg-black px-3 py-1 text-2xl tracking-[0.12em] sm:text-3xl text-phosphor" aria-label="내 이어하기 코드">
          {code}
        </output>
        <button type="button" onClick={copy} className="min-h-10 border border-phosphor px-3 text-lg text-phosphor hover:bg-phosphor hover:text-black">
          {copied ? 'COPIED!' : '코드 복사'}
        </button>
      </div>

      <form onSubmit={check} className="mt-3 flex flex-wrap items-center gap-2 border-t border-dashed border-foreground/20 pt-3">
        <label htmlFor="load-code" className="text-lg text-foreground/70">
          LOAD &gt;
        </label>
        <input
          id="load-code"
          value={input}
          onChange={(event) => setInput(event.target.value.toUpperCase().slice(0, 20))}
          placeholder="XXXXX-XXXXX-XXXXX"
          autoComplete="off"
          spellCheck={false}
          className="min-h-10 w-60 max-w-full border border-foreground/30 bg-black px-2 text-xl tracking-[0.1em] text-foreground outline-none focus:border-phosphor"
        />
        <button type="submit" className="min-h-10 border border-aqua px-3 text-lg text-aqua hover:bg-aqua hover:text-black">
          이어하기
        </button>
      </form>
      <p role="status" className="mt-2 font-sans text-sm">
        {error && <span className="text-error">{error}</span>}
        {done && <span className="text-phosphor">{done}</span>}
      </p>
      {pending && (
        <div role="alertdialog" aria-labelledby="load-title" className="mt-2 border-2 border-warn bg-black p-3">
          <p id="load-title" className="text-lg text-warn">
            기록 {pending.ids.length}개짜리 코드예요.
          </p>
          <p className="mt-1 font-sans text-sm text-foreground/70 [word-break:keep-all]">
            불러오면 이 기기의 기록({count}개)은 코드 내용으로 바뀌어요. 이어할까요?
          </p>
          <div className="mt-3 flex justify-end gap-2 text-lg">
            <button type="button" autoFocus onClick={() => setPending(null)} className="border border-foreground/40 px-3 py-1 hover:border-phosphor">
              아니요
            </button>
            <button type="button" onClick={load} className="border border-warn px-3 py-1 text-warn hover:bg-warn hover:text-black">
              불러오기
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
