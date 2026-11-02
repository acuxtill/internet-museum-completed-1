'use client'

import { useState } from 'react'
import { discover, useDiscoverOnMount } from '@/lib/archive-store'

const MENUS: Record<string, { title: string; lines: string[] }> = {
  '1': { title: '자유게시판', lines: ['[001] 오늘 비 많이 오네요', '[002] PC통신 처음인데 질문있어요', '[003] 모뎀 접속 속도 빠른 분?', '[004] 이번 주 정모 장소 공지'] },
  '2': { title: '동호회', lines: ['[001] ★ 별밤 음악동호회 ★', '[002] 사진 좋아하는 사람 모여요', '[003] 영화 같이 보실 분', '[004] 새 회원 등업 안내'] },
  '4': { title: '자료실', lines: ['[001] midi_player.zip     48KB', '[002] homepage_skin.zip  126KB', '[003] typing_patch.zip    82KB', '[004] pc_game_demo.zip    311KB'] },
}

export function PcPage() {
  useDiscoverOnMount('pc-communication')
  const [screen, setScreen] = useState('main')
  const [command, setCommand] = useState('')
  const go = (value: string) => { const key = value.trim(); if (MENUS[key]) { setScreen(key); discover(key === '1' ? 'bbs-board' : key === '2' ? 'internet-cafe' : 'data-room') } }
  return <div className="mx-auto max-w-3xl p-4 sm:p-8"><div className="border-4 border-[#183b9c] bg-[#07133b] p-2 text-[#c8d7ff] shadow-[8px_8px_0_#000]"><div className="border-2 border-[#4868c0] p-4 sm:p-6"><p className="font-pixel text-lg text-[#7ea1ff]">01410 CONNECTING...</p><h1 className="font-pixel text-5xl text-[#8db2ff]">PC COMMUNICATION</h1><p className="mt-2 text-sm text-[#9eb4e8]">삐— 지지직— 접속되었습니다. 마우스 없이 번호와 명령어로 이동합니다.</p><div className="mt-6 min-h-80 border-2 border-[#4868c0] bg-[#020718] p-4 font-mono text-sm leading-7"><p className="text-[#7ea1ff]">{`{ INTERNET ARCHIVE BBS }`}</p>{screen === 'main' ? <><p>1. 자유게시판</p><p>2. 동호회</p><p>3. 쪽지함</p><p>4. 자료실</p><p>0. 로그아웃</p></> : <><p className="mt-3 text-[#b9c9ff]">--- {MENUS[screen].title} ---</p>{MENUS[screen].lines.map((line) => <button key={line} onClick={() => discover(screen === '1' ? 'bbs-board' : screen === '2' ? 'internet-cafe' : 'data-room')} className="block text-left text-[#c8d7ff] hover:text-white hover:underline">{line}</button>)}<button onClick={() => setScreen('main')} className="mt-4 block text-[#7ea1ff] hover:underline">[ M ] 메인 메뉴</button></>}</div><form onSubmit={(e) => { e.preventDefault(); go(command) }} className="mt-3 flex gap-2"><span className="font-mono text-[#7ea1ff]">COMMAND:</span><input value={command} onChange={(e) => setCommand(e.target.value)} inputMode="numeric" className="min-w-0 flex-1 bg-transparent text-white outline-none" aria-label="PC통신 명령어" placeholder="번호 입력 후 Enter" /></form><p className="mt-3 text-xs text-[#6f86bd]">TIP: 1 / 2 / 4 를 입력해 게시판, 동호회, 자료실에 들어가세요.</p></div></div></div>
}
