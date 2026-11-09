import { useSyncExternalStore } from 'react'
import { TRACKS, parsePattern, type NoteEvent } from '@/lib/data/tracks'

export type PlayerState = {
  trackIndex: number
  playing: boolean
  position: number
  duration: number
  volume: number
  supported: boolean
}

type Compiled = {
  melody: Map<number, NoteEvent>
  bass: Map<number, NoteEvent>
  steps: number
  stepDur: number
}

const compiled: Compiled[] = TRACKS.map((track) => {
  const melody = parsePattern(track.melody)
  const bass = parsePattern(track.bass)
  return {
    melody: new Map(melody.events.map((event) => [event.step, event])),
    bass: new Map(bass.events.map((event) => [event.step, event])),
    steps: melody.steps,
    stepDur: 60 / track.bpm / 2,
  }
})

let state: PlayerState = {
  trackIndex: 0,
  playing: false,
  position: 0,
  duration: compiled[0].steps * compiled[0].stepDur,
  volume: 0.6,
  supported: true,
}
const listeners = new Set<() => void>()
const setState = (patch: Partial<PlayerState>) => {
  state = { ...state, ...patch }
  listeners.forEach((listener) => listener())
}

let ctx: AudioContext | null = null
let master: GainNode | null = null
let analyser: AnalyserNode | null = null
let noiseBuffer: AudioBuffer | null = null
let schedulerId: number | null = null
let tickerId: number | null = null
let nextStep = 0
let nextTime = 0

const midiToFreq = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12)

function ensureContext() {
  if (ctx) return ctx
  const AudioCtor =
    typeof window !== 'undefined'
      ? window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      : undefined
  if (!AudioCtor) {
    setState({ supported: false })
    return null
  }
  ctx = new AudioCtor()
  master = ctx.createGain()
  master.gain.value = state.volume * 0.25
  analyser = ctx.createAnalyser()
  analyser.fftSize = 256
  analyser.smoothingTimeConstant = 0.7
  master.connect(analyser)
  analyser.connect(ctx.destination)
  noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.1, ctx.sampleRate)
  const data = noiseBuffer.getChannelData(0)
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1
  return ctx
}

function playTone(freq: number, start: number, length: number, type: OscillatorType, gain: number) {
  if (!ctx || !master) return
  const osc = ctx.createOscillator()
  const env = ctx.createGain()
  osc.type = type
  osc.frequency.value = freq
  env.gain.setValueAtTime(0, start)
  env.gain.linearRampToValueAtTime(gain, start + 0.01)
  env.gain.setValueAtTime(gain, start + Math.max(0.02, length - 0.04))
  env.gain.linearRampToValueAtTime(0, start + length)
  osc.connect(env).connect(master)
  osc.start(start)
  osc.stop(start + length + 0.02)
}

function playHat(start: number, gain: number) {
  if (!ctx || !master || !noiseBuffer) return
  const source = ctx.createBufferSource()
  const filter = ctx.createBiquadFilter()
  const env = ctx.createGain()
  source.buffer = noiseBuffer
  filter.type = 'highpass'
  filter.frequency.value = 6000
  env.gain.setValueAtTime(gain, start)
  env.gain.exponentialRampToValueAtTime(0.001, start + 0.05)
  source.connect(filter).connect(env).connect(master)
  source.start(start)
  source.stop(start + 0.06)
}

function scheduleStep(step: number, time: number) {
  const track = TRACKS[state.trackIndex]
  const data = compiled[state.trackIndex]
  const melody = data.melody.get(step)
  if (melody) playTone(midiToFreq(melody.midi), time, melody.length * data.stepDur * 0.95, track.wave, track.wave === 'square' ? 0.18 : 0.35)
  const bass = data.bass.get(step)
  if (bass) playTone(midiToFreq(bass.midi), time, bass.length * data.stepDur * 0.9, 'triangle', 0.45)
  if (track.drums) playHat(time, step % 2 === 0 ? 0.25 : 0.1)
}

function scheduler() {
  if (!ctx) return
  const data = compiled[state.trackIndex]
  while (nextTime < ctx.currentTime + 0.15) {
    scheduleStep(nextStep, nextTime)
    nextTime += data.stepDur
    nextStep = (nextStep + 1) % data.steps
  }
}

function currentPosition() {
  if (!ctx) return state.position
  const data = compiled[state.trackIndex]
  const length = data.steps * data.stepDur
  const raw = nextStep * data.stepDur - (nextTime - ctx.currentTime)
  return ((raw % length) + length) % length
}

function stopTimers() {
  if (schedulerId !== null) window.clearInterval(schedulerId)
  if (tickerId !== null) window.clearInterval(tickerId)
  schedulerId = null
  tickerId = null
}

function startFrom(position: number) {
  const audio = ensureContext()
  if (!audio) return
  if (audio.state === 'suspended') void audio.resume()
  stopTimers()
  const data = compiled[state.trackIndex]
  nextStep = Math.floor(position / data.stepDur) % data.steps
  nextTime = audio.currentTime + 0.05
  scheduler()
  schedulerId = window.setInterval(scheduler, 40)
  tickerId = window.setInterval(() => setState({ position: currentPosition() }), 200)
  setState({ playing: true, position: nextStep * data.stepDur })
}

/** 스펙트럼 표시용. 아직 소리를 한 번도 안 틀었으면 null */
export function getAnalyser() {
  return analyser
}

export const chiptune = {
  play(trackIndex?: number) {
    if (trackIndex !== undefined && trackIndex !== state.trackIndex) {
      const data = compiled[trackIndex]
      setState({ trackIndex, position: 0, duration: data.steps * data.stepDur })
      startFrom(0)
      return
    }
    startFrom(state.position)
  },
  pause() {
    const position = currentPosition()
    stopTimers()
    setState({ playing: false, position })
  },
  stop() {
    stopTimers()
    setState({ playing: false, position: 0 })
  },
  toggle() {
    if (state.playing) chiptune.pause()
    else chiptune.play()
  },
  select(trackIndex: number, autoplay = state.playing) {
    const index = (trackIndex + TRACKS.length) % TRACKS.length
    const data = compiled[index]
    stopTimers()
    setState({ trackIndex: index, position: 0, duration: data.steps * data.stepDur, playing: false })
    if (autoplay) startFrom(0)
  },
  next() {
    chiptune.select(state.trackIndex + 1)
  },
  prev() {
    if (state.position > 2) chiptune.seek(0)
    else chiptune.select(state.trackIndex - 1)
  },
  seek(position: number) {
    const clamped = Math.max(0, Math.min(state.duration - 0.01, position))
    if (state.playing) startFrom(clamped)
    else setState({ position: clamped })
  },
  setVolume(volume: number) {
    const clamped = Math.max(0, Math.min(1, volume))
    if (master) master.gain.value = clamped * 0.25
    setState({ volume: clamped })
  },
}

const serverState = state
export function useChiptune() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    () => state,
    () => serverState,
  )
}

export function formatTime(seconds: number) {
  const total = Math.max(0, Math.floor(seconds))
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}
