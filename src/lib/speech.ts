// Vocabulary recordings and Web Speech API fallback.
//
// iOS Safari (and every iOS browser, which all run WebKit) needs four things
// desktop browsers don't:
//
// 1. Speech must first be started from a user gesture. Until then speak() is
//    silently ignored — which is why auto-speaking a card as it appears works
//    on desktop and never on an iPhone. unlockOnFirstGesture() speaks an empty
//    utterance on the first tap, after which speech started from code works.
// 2. cancel() followed by speak() in the same tick drops the new utterance.
//    So cancel only when something is actually playing, and speak a moment
//    later in that case.
// 3. With the phone set to Vietnamese, `lang = 'en-US'` alone may not pick an
//    English voice. Choose one explicitly — the best one (voices.ts), since
//    the first en-US voice on Apple devices is a robotic one.
// 4. With the ring/silent switch on silent, speech is muted on the built-in
//    speaker (headphones still work), while the podcast <audio> plays fine.
//    iOS files speech under "ambient" sound, which the switch silences, and
//    media elements under "playback", which it does not. So the page's audio
//    session is moved to playback: through navigator.audioSession where
//    Safari has it (17+), and also by looping a silent <audio> clip while
//    words are being spoken. Starting that clip takes a moment, so it keeps
//    running for a few seconds after a word: the next tap speaks at once.

import { pickVoice } from './voices.ts'
import { normalizeText } from './vocabulary.ts'

const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined
export const dictionaryPronunciationEnabled =
  import.meta.env?.VITE_MERRIAM_WEBSTER_PRONUNCIATION === 'true'

/** False where the browser has no speech synthesis at all (the games skip listening then). */
export const canSpeak = Boolean(synth)

const IS_IOS =
  typeof navigator !== 'undefined' &&
  (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
    // iPadOS reports itself as a Mac.
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))

let voices: SpeechSynthesisVoice[] = []

function refreshVoices() {
  voices = synth?.getVoices() ?? []
  return voices
}

if (synth) {
  refreshVoices()
  // Voices load asynchronously (always on Chrome, sometimes on iOS).
  synth.addEventListener?.('voiceschanged', refreshVoices)
}

// ------------------------------------------------------------ (4) silent switch

// Safari 17+ only, and not in TypeScript's DOM types yet.
interface AudioSession {
  type: 'auto' | 'playback' | 'transient' | 'transient-solo' | 'ambient' | 'play-and-record'
}

declare global {
  interface Navigator {
    audioSession?: AudioSession
  }
}

function setPlaybackSession() {
  try {
    if (navigator.audioSession) navigator.audioSession.type = 'playback'
  } catch {
    // Older Safari: fall back to the silent clip below.
  }
}

/** One second of 8 kHz, 8-bit mono silence as a WAV blob URL. */
function silentWavUrl() {
  const samples = 8000
  const view = new DataView(new ArrayBuffer(44 + samples))
  const text = (offset: number, s: string) =>
    [...s].forEach((c, i) => view.setUint8(offset + i, c.charCodeAt(0)))
  text(0, 'RIFF')
  view.setUint32(4, 36 + samples, true)
  text(8, 'WAVE')
  text(12, 'fmt ')
  view.setUint32(16, 16, true) // fmt chunk size
  view.setUint16(20, 1, true) // PCM
  view.setUint16(22, 1, true) // mono
  view.setUint32(24, 8000, true) // sample rate
  view.setUint32(28, 8000, true) // byte rate
  view.setUint16(32, 1, true) // block align
  view.setUint16(34, 8, true) // bits per sample
  text(36, 'data')
  view.setUint32(40, samples, true)
  for (let i = 0; i < samples; i++) view.setUint8(44 + i, 128) // 8-bit silence
  return URL.createObjectURL(new Blob([view], { type: 'audio/wav' }))
}

let keepAlive: HTMLAudioElement | null = null

function silentClip() {
  if (!keepAlive) {
    keepAlive = new Audio(silentWavUrl())
    keepAlive.loop = true
  }
  return keepAlive
}

/** The podcast player, if it is playing — then the session is playback already. */
function otherMediaPlaying() {
  return [...document.querySelectorAll<HTMLMediaElement>('audio, video')].some(
    (m) => !m.paused && !m.ended,
  )
}

// How long the silent clip keeps running after a word, so the next tap does
// not wait for it to start again.
const LINGER_MS = 8000
// iOS sometimes never fires `end`; don't leave the clip looping forever.
const MAX_HOLD_MS = 30000

let releaseTimer: ReturnType<typeof setTimeout> | undefined

function releaseAfter(ms: number) {
  clearTimeout(releaseTimer)
  releaseTimer = setTimeout(() => keepAlive?.pause(), ms)
}

/**
 * Hold the playback session while `utterance` is spoken. Resolves once the
 * silent clip is playing (at once when it already is, or isn't needed), so
 * speech starts after the session has switched rather than being muted.
 */
function holdPlaybackSession(utterance: SpeechSynthesisUtterance): Promise<void> {
  setPlaybackSession()
  if (!IS_IOS || otherMediaPlaying()) return Promise.resolve()

  const clip = silentClip()
  const settle = () => {
    // A word cut off by a newer one must not start the newer one's countdown.
    if (current === utterance) releaseAfter(LINGER_MS)
  }
  utterance.addEventListener('end', settle)
  utterance.addEventListener('error', settle)
  releaseAfter(MAX_HOLD_MS)

  if (!clip.paused) return Promise.resolve()
  const started = clip.play().catch(() => {})
  // Don't hold the word back for long if play() is slow to settle.
  return Promise.race([started, new Promise<void>((r) => setTimeout(r, 250))])
}

// ------------------------------------------------------------------- speaking

// iOS garbage-collects an utterance that nothing references, cutting it off.
let current: SpeechSynthesisUtterance | null = null
let stopRecording: (() => void) | undefined

const VOICE_ERRORS = new Set<SpeechSynthesisErrorCode>([
  'network',
  'synthesis-unavailable',
  'synthesis-failed',
  'voice-unavailable',
])

function applyVoice(utterance: SpeechSynthesisUtterance, voice: SpeechSynthesisVoice | null) {
  utterance.lang = voice?.lang || 'en-US'
  if (voice) utterance.voice = voice
}

/** Play a dictionary recording when available, with speech synthesis as a fallback. */
export function speakWord(text: string | null | undefined) {
  // Parentheses mark a slot in entries such as "ask (someone) out".
  const word = normalizeText(text).replace(/\((some(?:one|body|thing)(?:['’]s)?)\)/gi, '$1')
  if (!word) return

  const speakFallback = () => speakWithBrowser(word, 1, true)
  stopRecording?.()
  if (!dictionaryPronunciationEnabled || typeof Audio === 'undefined') {
    speakFallback()
    return
  }

  current = null
  if (synth && (synth.speaking || synth.pending)) synth.cancel()
  setPlaybackSession()

  // Start playback inside the tap handler so Safari can follow the audio redirect.
  const audio = new Audio()
  const stop = () => {
    stopRecording = undefined
    clearTimeout(timer)
    audio.pause()
    audio.removeAttribute('src')
    audio.load()
  }
  const fallback = () => {
    if (stopRecording !== stop) return
    stop()
    speakFallback()
  }
  const timer = setTimeout(fallback, 3000)
  stopRecording = stop
  audio.addEventListener('error', fallback, { once: true })
  audio.addEventListener(
    'ended',
    () => {
      if (stopRecording === stop) stop()
    },
    { once: true },
  )
  audio.src = `/api/pronunciation?${new URLSearchParams({ word })}`
  audio.play().then(() => clearTimeout(timer), fallback)
}

/**
 * Read sentences a little slower for learners. Dictation can set its own rate.
 */
export function speak(text: string | null | undefined, { rate = 0.9 }: { rate?: number } = {}) {
  if (!text) return
  stopRecording?.()
  speakWithBrowser(text, rate)
}

function speakWithBrowser(text: string, rate: number, preferUs = false) {
  if (!text || !synth) return
  const available = voices.length ? voices : refreshVoices()
  const usVoices = preferUs
    ? available.filter((voice) => /^en[-_]US(?:[-_]|$)/i.test(voice.lang))
    : []
  const candidates = usVoices.length ? usVoices : available
  playUtterance(
    text,
    rate,
    pickVoice(candidates),
    pickVoice(candidates.filter((voice) => voice.localService)),
  )
}

function playUtterance(
  text: string,
  rate: number,
  voice: SpeechSynthesisVoice | null,
  fallback: SpeechSynthesisVoice | null = null,
) {
  if (!synth) return
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.rate = rate
  applyVoice(utterance, voice)
  current = utterance

  // A paused engine (iOS after the tab was backgrounded) ignores new speech.
  if (synth.paused) synth.resume()

  const wasBusy = synth.speaking || synth.pending
  if (wasBusy) synth.cancel()

  const sessionReady = holdPlaybackSession(utterance)
  if (voice && fallback && fallback !== voice) {
    utterance.addEventListener('error', (event) => {
      if (current === utterance && VOICE_ERRORS.has(event.error)) {
        playUtterance(text, rate, fallback)
      }
    })
  }

  sessionReady.then(() => {
    if (current !== utterance) return // a newer word took over meanwhile
    if (wasBusy && IS_IOS) {
      // See (2) above. Speech is already unlocked if something was playing, so
      // leaving the gesture's call stack here is fine.
      setTimeout(() => current === utterance && synth.speak(utterance), 60)
    } else {
      synth.speak(utterance)
    }
  })
}

let unlocked = false

/**
 * See (1) and (4) above. Install once; the first tap or key press anywhere
 * unlocks speech — and, on iOS, the silent clip — so that later calls from
 * effects (auto-speak) are allowed to play.
 */
export function unlockOnFirstGesture() {
  if (!synth || unlocked) return
  const EVENTS = ['touchend', 'click', 'keydown']
  const unlock = () => {
    if (unlocked) return
    unlocked = true
    for (const type of EVENTS) window.removeEventListener(type, unlock, true)

    setPlaybackSession()
    if (IS_IOS) {
      // Media elements also need one play() from a gesture before code may
      // start them. Start and stop straight away.
      const clip = silentClip()
      clip.play().then(
        () => clip.pause(),
        () => {},
      )
    }

    // Silent, but in the voice words will use: loading that voice now spares
    // the first real word the wait.
    const silent = new SpeechSynthesisUtterance(' ')
    silent.volume = 0
    applyVoice(silent, pickVoice(voices.length ? voices : refreshVoices()))
    synth.speak(silent)
  }
  for (const type of EVENTS) window.addEventListener(type, unlock, true)
}
