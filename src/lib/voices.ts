// Choosing the voice English is read in.
//
// Browsers list every installed voice, alphabetically on Apple devices, so
// "the first en-US voice" is Aaron or the novelty Albert: both robotic, while
// Samantha or a downloaded Enhanced/Premium voice sits further down. So voices
// are ranked instead. scripts/verify_speech.js checks the ranking against the
// lists real browsers report.

/** What the ranking reads from a SpeechSynthesisVoice. */
export type VoiceInfo = Pick<SpeechSynthesisVoice, 'name' | 'lang' | 'localService'>

// Apple's novelty and Eloquence voices: fun or robotic, a last resort only.
const ROBOTIC =
  /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Kathy|Ralph|Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley)\b/i

// Known standard voices. Explicit quality labels take priority over this list.
const CLEAR_STANDARD = [
  'Samantha',
  'Ava',
  'Allison',
  'Susan',
  'Tom',
  'Nathan',
  'Zoe',
  'Evan',
  'Joelle',
  'Noelle',
  'Nicky',
  'Google US English',
]

function score(voice: VoiceInfo): number {
  if (!/^en(?:[-_]|$)/i.test(voice.lang)) return -Infinity

  // The vocabulary's IPA uses American English. Match that accent among
  // high-quality voices, then favor neural or Premium over Enhanced.
  const accent = /^en[-_]US(?:[-_]|$)/i.test(voice.lang) ? 20 : 0
  const local = voice.localService ? 5 : 0
  const name = voice.name.trim()
  if (ROBOTIC.test(name)) return -100 + accent + local

  if (/\b(premium|neural|natural)\b/i.test(name)) return 70 + accent + local
  if (/\benhanced\b/i.test(name)) return 60 + accent + local
  if (/\bcompact\b/i.test(name)) return accent + local

  const standard = CLEAR_STANDARD.findIndex(
    (known) => name === known || name.startsWith(`${known} `),
  )
  const quality =
    standard === -1 ? 0 : 30 + (CLEAR_STANDARD.length - standard) / CLEAR_STANDARD.length
  return quality + accent + local
}

/** The best English voice among `voices`, or null when there is none. */
export function pickVoice<V extends VoiceInfo>(voices: readonly V[]): V | null {
  let best: V | null = null
  let bestScore = -Infinity
  for (const voice of voices) {
    const s = score(voice)
    if (s > bestScore) {
      best = voice
      bestScore = s
    }
  }
  return best
}
