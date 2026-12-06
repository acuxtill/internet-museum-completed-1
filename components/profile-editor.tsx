'use client'

import { AVATAR_PARTS, decodeAvatar, encodeAvatar, randomAvatar, type AvatarPart } from '@/lib/avatar'
import { usePersistentStore } from '@/lib/persistent-store'
import { profileStore } from '@/lib/stores'
import { cn } from '@/lib/utils'
import { PixelAvatar } from './pixel-avatar'

/** 그 시절 회색 창 모양의 픽셀 캐릭터 꾸미기 */
export function ProfileEditor({ className, showName = true }: { className?: string; showName?: boolean }) {
  const [profile, setProfile] = usePersistentStore(profileStore)
  const avatar = decodeAvatar(profile.avatar)
  const change = (part: AvatarPart, value: number) => setProfile((prev) => ({ ...prev, avatar: encodeAvatar({ ...decodeAvatar(prev.avatar), [part]: value }) }))

  return (
    <div className={cn('win-bevel bg-win p-[3px] text-black', className)}>
      <p className="bg-gradient-to-r from-[#000080] to-[#1084d0] px-1.5 py-[3px] text-[12px] font-bold text-white">내 픽셀 캐릭터 꾸미기</p>
      <div className="flex flex-col gap-3 p-2 sm:flex-row">
        {/* 모바일: 미리보기와 [아무거나!]를 한 줄로, 선택지는 아래에 넓게 */}
        <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-center sm:gap-1.5">
          <div className="win-inset bg-white p-1">
            <PixelAvatar value={profile.avatar} className="h-20 w-20 sm:h-24 sm:w-24" title="내 픽셀 캐릭터 미리보기" />
          </div>
          <button
            type="button"
            onClick={() => setProfile((prev) => ({ ...prev, avatar: randomAvatar() }))}
            className="win-bevel min-h-9 bg-win px-4 text-[12px] active:win-inset sm:min-h-8 sm:w-full sm:px-2"
          >
            아무거나!
          </button>
        </div>

        <div className="min-w-0 flex-1 space-y-1.5 text-[12px]">
          {showName && (
            <label className="flex items-center gap-2">
              <span className="w-14 shrink-0">닉네임</span>
              <input
                value={profile.name}
                onChange={(event) => setProfile((prev) => ({ ...prev, name: event.target.value.slice(0, 16) }))}
                maxLength={16}
                placeholder="방명록 이름"
                className="win-inset min-h-8 min-w-0 flex-1 bg-white px-1.5 text-[13px] outline-none"
              />
            </label>
          )}
          {AVATAR_PARTS.map((part) => (
            <div key={part.id} className="flex items-center gap-2" role="group" aria-label={part.label}>
              <span className="w-14 shrink-0">{part.label}</span>
              {part.color ? (
                <span className="flex flex-wrap gap-[3px] sm:gap-1">
                  {part.options.map((color, i) => (
                    <button
                      key={color}
                      type="button"
                      aria-label={`${part.label} ${i + 1}번`}
                      aria-pressed={avatar[part.id] === i}
                      onClick={() => change(part.id, i)}
                      className={cn('h-[26px] w-[26px] p-[3px] sm:h-7 sm:w-7', avatar[part.id] === i ? 'win-inset bg-[#dfdfdf] outline-dotted outline-1 outline-black' : 'win-bevel bg-win')}
                    >
                      <span className="block h-full w-full border border-black/40" style={{ background: color }} />
                    </button>
                  ))}
                </span>
              ) : (
                <span className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={`이전 ${part.label}`}
                    onClick={() => change(part.id, (avatar[part.id] + part.options.length - 1) % part.options.length)}
                    className="win-bevel h-7 w-7 bg-win active:win-inset"
                  >
                    ◀
                  </button>
                  <span className="win-inset flex h-7 w-20 items-center justify-center bg-white" aria-live="polite">
                    {part.options[avatar[part.id]]}
                  </span>
                  <button
                    type="button"
                    aria-label={`다음 ${part.label}`}
                    onClick={() => change(part.id, (avatar[part.id] + 1) % part.options.length)}
                    className="win-bevel h-7 w-7 bg-win active:win-inset"
                  >
                    ▶
                  </button>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
