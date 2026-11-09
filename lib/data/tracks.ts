/**
 * Original chiptune loops composed for this project (no copyrighted material).
 * Each token is one 8th-note step: note name, "-" to hold, "." for rest.
 */
export type Track = {
  id: string
  title: string
  artist: string
  bpm: number
  wave: OscillatorType
  melody: string
  bass: string
  drums?: boolean
  mood: string
}

export const TRACKS: Track[] = [
  {
    id: 'dotori-waltz',
    title: '도토리 왈츠',
    artist: 'BGM shop #01',
    bpm: 132,
    wave: 'square',
    mood: '설레는',
    melody: 'E5 G5 C6 - B5 G5 A5 - G5 E5 F5 E5 D5 - - . C5 E5 G5 - A5 G5 F5 - D5 B4 D5 F5 C5 - - .',
    bass: 'C3 - G3 - A2 - E3 - F2 - C3 - G2 - B2 - A2 - E3 - F2 - A2 - G2 - G2 - C3 - . .',
  },
  {
    id: 'chat-3am',
    title: '새벽 3시 채팅방',
    artist: 'nightowl_99',
    bpm: 92,
    wave: 'triangle',
    mood: '몽롱한',
    melody: 'A4 - C5 - E5 - D5 C5 B4 - - - G4 - - . A4 - C5 - E5 - G5 E5 F5 - E5 D5 E5 - - .',
    bass: 'A2 - - - F2 - - - G2 - - - E2 - - - A2 - - - F2 - - - D2 - - - E2 - - -',
  },
  {
    id: 'pcbang-7',
    title: 'PC방 BGM #7',
    artist: '24시 제일PC',
    bpm: 150,
    wave: 'square',
    mood: '신나는',
    drums: true,
    melody: 'A4 A4 C5 A4 D5 A4 E5 D5 C5 C5 E5 C5 G5 E5 D5 C5 A4 A4 C5 A4 D5 A4 E5 G5 A5 G5 E5 D5 E5 - - .',
    bass: 'A2 A3 A2 A3 F2 F3 F2 F3 C3 C4 C3 C4 G2 G3 G2 G3 A2 A3 A2 A3 F2 F3 F2 F3 C3 C4 C3 C4 G2 G3 G2 G3',
  },
  {
    id: 'rainy-homepage',
    title: '비 오는 날의 홈피',
    artist: 'sky_blue',
    bpm: 100,
    wave: 'sine',
    mood: '센치한',
    melody: 'D5 - F5 - A5 - G5 F5 E5 - C5 - D5 - - - A4 - D5 - F5 E5 D5 C5 Bb4 - A4 - D5 - - -',
    bass: 'D3 - - - Bb2 - - - C3 - - - A2 - - - D3 - - - G2 - - - A2 - - - D3 - - -',
  },
  {
    id: 'after-school-arcade',
    title: '방과후 오락실',
    artist: '동네 게임랜드',
    bpm: 160,
    wave: 'square',
    mood: '두근두근',
    drums: true,
    melody: 'E5 . E5 G5 B5 - A5 G5 F#5 - D5 - E5 - - . G5 . G5 A5 B5 - D6 B5 A5 G5 F#5 D5 E5 - - .',
    bass: 'E2 E3 E2 E3 C3 C4 C3 C4 D3 D4 D3 D4 E2 E3 E2 E3 G2 G3 G2 G3 C3 C4 C3 C4 D3 D4 D3 D4 E2 E3 E2 E3',
  },
  {
    id: 'ilchon-request',
    title: '일촌 신청했어요',
    artist: 'pinky_star',
    bpm: 120,
    wave: 'triangle',
    mood: '설레는',
    melody: 'F5 A5 C6 A5 G5 - E5 - F5 G5 A5 - G5 - - . A5 Bb5 C6 - D6 C6 A5 F5 G5 - A5 G5 F5 - - .',
    bass: 'F2 - C3 - C3 - G2 - D3 - A2 - C3 - - - Bb2 - F3 - Bb2 - D3 - C3 - E3 - F2 - - -',
  },
  {
    id: 'modem-connecting',
    title: '모뎀 접속 중...',
    artist: '삐-삐비빅',
    bpm: 84,
    wave: 'sine',
    mood: '아련한',
    melody: 'E5 - - - D5 - C5 - G4 - - - . . . . A4 - C5 - E5 - G5 - F5 - E5 - D5 - - .',
    bass: 'A2 - - - - - - - F2 - - - - - - - C3 - - - - - - - G2 - - - - - - -',
  },
  {
    id: 'wave-surfing',
    title: '파도타기 출발!',
    artist: 'surf_boy',
    bpm: 140,
    wave: 'square',
    mood: '경쾌한',
    drums: true,
    melody: 'G5 B5 D6 B5 C6 - A5 - B5 G5 A5 F#5 G5 - - . D5 G5 B5 G5 A5 - F#5 - G5 E5 F#5 D5 G5 - - .',
    bass: 'G2 D3 G2 D3 C3 G3 C3 G3 G2 D3 D2 A2 G2 D3 G2 . G2 D3 G2 D3 D3 A3 D3 A3 E2 B2 D2 A2 G2 D3 G2 .',
  },
]

export type NoteEvent = { step: number; midi: number; length: number }

const NOTE_INDEX: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }

function toMidi(token: string): number | null {
  const match = /^([A-G])(#|b)?(\d)$/.exec(token)
  if (!match) return null
  const [, letter, accidental, octave] = match
  const offset = accidental === '#' ? 1 : accidental === 'b' ? -1 : 0
  return (Number(octave) + 1) * 12 + NOTE_INDEX[letter] + offset
}

export function parsePattern(pattern: string): { events: NoteEvent[]; steps: number } {
  const tokens = pattern.trim().split(/\s+/)
  const events: NoteEvent[] = []
  tokens.forEach((token, step) => {
    if (token === '-') {
      const last = events[events.length - 1]
      if (last && last.step + last.length === step) last.length += 1
      return
    }
    const midi = toMidi(token)
    if (midi !== null) events.push({ step, midi, length: 1 })
  })
  return { events, steps: tokens.length }
}

export function trackLengthSeconds(track: Track) {
  const steps = track.melody.trim().split(/\s+/).length
  return steps * (60 / track.bpm / 2)
}
