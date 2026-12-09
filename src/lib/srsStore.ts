// In-memory state for vocabulary study, persisted incrementally in IndexedDB.
//
// Components read it through useSrs() (useSyncExternalStore), and change it only
// through the exported actions, so every write is saved and every subscriber
// re-renders from the same snapshot.
//
// Every action stamps what it changes with `updatedAt` and every deletion
// leaves a tombstone, so sync.ts can push this device's edits and merge in
// other devices' (last write wins; lesson progress instead merges by the later
// time of each step).

import { useSyncExternalStore } from 'react'
import type { Episode, VocabEntry } from '../types'
// With the extensions: scripts/verify_srs_store.js runs this file in Node, which
// does not resolve extensionless imports (tsconfig allows .ts imports).
import {
  addDays,
  cardContent,
  cardId,
  createCard,
  dayKey,
  isDue,
  schedule,
  stageOf,
} from './srs.ts'
import type { Card, CardContent, CardState, Rating, Stage } from './srs'
import { uuid } from './uuid.ts'
import { isCoreDeck, isCoreStudyWord, vocabFile } from './coreDecks.ts'
import { hasMigratedSrs, LEGACY_SRS_KEY, openSrsPersistence } from './srsPersistence.ts'
import type { SrsPersistence } from './srsPersistence.ts'

export interface StoredCard extends Card {
  updatedAt: number
}

export interface DeckMeta {
  addedAt: number
  updatedAt: number
}

export interface Settings {
  autoSpeak: boolean
  lastEpisodeId: number | null
  /** New cards a day when studying the whole garden; null = no limit. */
  newPerDay: number | null
}

export interface DayCounts {
  reviews: number
  learned: number
}

export interface ReviewLog {
  id: string
  cardId: string
  rating: Rating
  stateBefore: CardState
  intervalBefore: number
  intervalAfter: number
  reviewedAt: number
  day: string
}

/** The four steps of an episode's lesson loop, in order (see components/LessonSteps.tsx). */
export type LessonStep = 'preview' | 'listen' | 'review' | 'relisten'
export const LESSON_STEPS: LessonStep[] = ['preview', 'listen', 'review', 'relisten']
/** When each step was done (ms; across devices, the latest copy's time); a missing step is not done yet. */
export type LessonProgress = Partial<Record<LessonStep, number>>

export interface SrsState {
  cards: Record<string, StoredCard>
  decks: number[]
  deckMeta: Record<number, DeckMeta>
  settings: Settings
  settingsUpdatedAt: number
  days: Record<string, DayCounts>
  tombstones: { cards: Record<string, number>; decks: Record<number, number> }
  pendingLogs: ReviewLog[]
  resetAt: number | null
  lessons: Record<number, LessonProgress>
}

/** Per stage, plus what is due, what can be studied ahead, and how many new cards today allows. */
export type Summary = Record<Stage | 'total' | 'due' | 'ahead' | 'freshToday', number>

// The /sync wire format, as server/src/sync/wire.ts and schema.ts define it.
export interface SrsChanges {
  cards: StoredCard[]
  deletedCards: { id: string; deletedAt: number }[]
  decks: ({ episodeId: number } & DeckMeta)[]
  deletedDecks: { episodeId: number; deletedAt: number }[]
  settings: (Settings & { updatedAt: number }) | null
  reviewLogs: ReviewLog[]
  resetAt: number | null
  lessons: ({ episodeId: number } & LessonProgress)[]
}

export interface SyncResponse {
  cursor: number
  changes: Omit<SrsChanges, 'reviewLogs' | 'resetAt' | 'settings' | 'lessons'> & {
    // A server from before the cap sends no newPerDay; null means no limit.
    settings:
      (Omit<Settings, 'newPerDay'> & { newPerDay?: number | null; updatedAt: number }) | null
    // A server from before the lesson loop sends none.
    lessons?: ({ episodeId: number } & LessonProgress)[]
  }
  days: Record<string, DayCounts>
  resetAt: number | null
}

// Before settings.lastEpisodeId, App.tsx kept the last episode under this key.
const LEGACY_LAST_EPISODE_KEY = 'englishpod_last_episode_id'

const DEFAULT_STATE: SrsState = {
  cards: {}, // id → card (see srs.createCard) + updatedAt
  decks: [], // episode ids, in the order they were added
  deckMeta: {}, // episode id → { addedAt, updatedAt }
  settings: { autoSpeak: true, lastEpisodeId: null, newPerDay: 15 },
  settingsUpdatedAt: 0,
  days: {}, // YYYY-MM-DD → { reviews, learned }
  tombstones: { cards: {}, decks: {} }, // id → deletedAt, until pushed
  pendingLogs: [], // review logs not pushed yet
  resetAt: null,
  lessons: {}, // episode id → LessonProgress
}

function loadLegacy() {
  try {
    const raw = localStorage.getItem(LEGACY_SRS_KEY)
    const saved = raw ? JSON.parse(raw) : {}
    return {
      raw,
      state: migrate({
        ...DEFAULT_STATE,
        ...saved,
        settings: { ...DEFAULT_STATE.settings, ...saved.settings },
        tombstones: { ...DEFAULT_STATE.tombstones, ...saved.tombstones },
      }),
    }
  } catch (error) {
    console.error('Error reading vocabulary progress:', error)
    return { raw: null, state: DEFAULT_STATE }
  }
}

/** Fill in the sync fields for progress saved before they existed. */
function migrate(s: SrsState, now = Date.now()): SrsState {
  const cards: Record<string, StoredCard> = {}
  for (const [id, card] of Object.entries(s.cards)) {
    cards[id] = card.updatedAt ? card : { ...card, updatedAt: card.lastReview ?? card.addedAt }
  }
  const deckMeta = { ...s.deckMeta }
  for (const episodeId of s.decks) {
    deckMeta[episodeId] ??= { addedAt: now, updatedAt: now }
  }
  let settings = s.settings
  if (settings.lastEpisodeId === null) {
    const legacy = parseInt(localStorage.getItem(LEGACY_LAST_EPISODE_KEY) ?? '', 10)
    if (Number.isInteger(legacy)) settings = { ...settings, lastEpisodeId: legacy }
  }
  // Settings someone chose before sync existed are a real edit: stamp them, or
  // they would lose to the untouched defaults of every other device.
  let { settingsUpdatedAt } = s
  if (!settingsUpdatedAt && JSON.stringify(settings) !== JSON.stringify(DEFAULT_STATE.settings)) {
    settingsUpdatedAt = now
  }
  return { ...s, cards, deckMeta, settings, settingsUpdatedAt }
}

let state = DEFAULT_STATE
let savedState = state
let persistence: SrsPersistence | undefined
let initialization: Promise<boolean> | undefined
let saving: Promise<void> | undefined
let clearVersion = 0
let savedClearVersion = 0
const listeners = new Set<() => void>()
const localChangeListeners = new Set<() => void>()
let logReviews = false

/** Restore progress before mounting the app or starting sync. */
export function initializeSrs(): Promise<boolean> {
  initialization ??= (async () => {
    if (typeof indexedDB !== 'undefined') {
      try {
        const disk = await openSrsPersistence(loadLegacy)
        persistence = disk.persistence
        state = savedState = disk.state
        return disk.restored
      } catch (error) {
        // An existing IndexedDB copy may be temporarily inaccessible. Starting
        // with empty state here could hide progress or advance the sync cursor.
        if (hasMigratedSrs()) throw error
        console.warn('IndexedDB unavailable for new or legacy progress:', error)
      }
    } else if (hasMigratedSrs()) {
      throw new Error('IndexedDB is unavailable')
    }
    const legacy = loadLegacy()
    state = savedState = legacy.state
    return legacy.raw !== null
  })()
  return initialization
}

const logPersistenceError = (error: unknown) =>
  console.error('Error saving vocabulary progress:', error)

function savePending(before?: SrsState, cardId?: string): Promise<void> {
  if (saving) return saving
  if (savedState === state) return Promise.resolve()
  const next = state
  const version = clearVersion
  if (!persistence) {
    try {
      localStorage.setItem(LEGACY_SRS_KEY, JSON.stringify(next))
      savedState = next
      savedClearVersion = version
      return Promise.resolve()
    } catch (error) {
      return Promise.reject(error)
    }
  }
  // A failed write keeps the previous durable snapshot so the next attempt
  // includes everything that did not commit.
  saving = persistence
    .save(
      savedState,
      next,
      version !== savedClearVersion,
      before === savedState ? cardId : undefined,
    )
    .then(() => {
      savedState = next
      savedClearVersion = version
    })
    .finally(() => {
      saving = undefined
    })
  void saving.then(
    () => savePending().catch(logPersistenceError),
    () => {},
  )
  return saving
}

/** Wait for the local commit before acknowledging a sync cursor. */
export async function flushSrs(): Promise<void> {
  while (savedState !== state) await savePending()
  await persistence?.checkGeneration()
}

/** `remote` marks merged sync results, which must not schedule another sync. */
function setState(
  updater: (s: SrsState) => SrsState,
  {
    remote = false,
    replace = false,
    cardId,
  }: { remote?: boolean; replace?: boolean; cardId?: string } = {},
) {
  const before = state
  const next = updater(before)
  if (next === before) return
  state = next
  if (replace) clearVersion++
  // Queue the transaction immediately so a quick reload can see its commit.
  void savePending(before, cardId).catch(logPersistenceError)
  for (const listener of listeners) {
    listener()
  }
  if (!remote) localChangeListeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useSrs() {
  return useSyncExternalStore(subscribe, () => state)
}

/** Subscribe to a field or another snapshot that is stable between updates. */
export function useSrsValue<T>(select: (state: SrsState) => T): T {
  return useSyncExternalStore(subscribe, () => select(state))
}

export function getSrsState() {
  return state
}

/** Called after every change made on this device (not after merging a sync). */
export function subscribeLocalChanges(listener: () => void) {
  localChangeListeners.add(listener)
  return () => {
    localChangeListeners.delete(listener)
  }
}

/**
 * Keep a log entry per answer. sync.ts turns this on while the progress belongs
 * to an account; signed-out use keeps only the daily counts.
 */
export function setReviewLogging(enabled: boolean) {
  logReviews = enabled
}

/**
 * Add a deck's words as new cards. A word already in the collection (from
 * another deck) is not duplicated — the deck is just linked to it. Which
 * content the shared card shows: adding an episode deck keeps the existing
 * content; adding a Top 1000 deck replaces it with the Top 1000 content (the
 * common sense of the word). Study progress is never touched, so Top 1000
 * content wins whichever deck was added first.
 */
export function addDeck(episodeId: number, entries: VocabEntry[], now = Date.now()) {
  const core = isCoreDeck(episodeId)
  setState((s) => {
    const cards = { ...s.cards }
    const cardTombstones = { ...s.tombstones.cards }
    entries.forEach((entry, index) => {
      if (!entry?.word) return
      const id = cardId(entry.word)
      const existing = cards[id]
      if (existing) {
        const linked = existing.episodeIds.includes(episodeId)
        const content = core ? cardContent(entry) : null
        const changed =
          content !== null &&
          (Object.keys(content) as (keyof typeof content)[]).some((k) => existing[k] !== content[k])
        if (!linked || changed) {
          cards[id] = {
            ...existing,
            ...(changed ? content : null),
            episodeIds: linked ? existing.episodeIds : [...existing.episodeIds, episodeId],
            updatedAt: now,
          }
        }
        return
      }
      // Offset addedAt by position so new cards come up in the episode's order.
      cards[id] = { ...createCard(entry, episodeId, now + index), updatedAt: now }
      delete cardTombstones[id]
    })
    const decks = s.decks.includes(episodeId) ? s.decks : [...s.decks, episodeId]
    const deckMeta = {
      ...s.deckMeta,
      [episodeId]: { addedAt: s.deckMeta[episodeId]?.addedAt ?? now, updatedAt: now },
    }
    const deckTombstones = { ...s.tombstones.decks }
    delete deckTombstones[episodeId]
    return {
      ...s,
      cards,
      decks,
      deckMeta,
      tombstones: { cards: cardTombstones, decks: deckTombstones },
    }
  })
}

/** Drop an episode. Cards it shares with another deck stay; the rest go. */
export function removeDeck(episodeId: number, now = Date.now()) {
  setState((s) => {
    const cards: Record<string, StoredCard> = {}
    const cardTombstones = { ...s.tombstones.cards }
    for (const [id, card] of Object.entries(s.cards)) {
      if (!card.episodeIds.includes(episodeId)) {
        cards[id] = card
        continue
      }
      const episodeIds = card.episodeIds.filter((e) => e !== episodeId)
      if (episodeIds.length) cards[id] = { ...card, episodeIds, updatedAt: now }
      else cardTombstones[id] = now
    }
    const deckMeta = { ...s.deckMeta }
    delete deckMeta[episodeId]
    return {
      ...s,
      cards,
      decks: s.decks.filter((e) => e !== episodeId),
      deckMeta,
      tombstones: { cards: cardTombstones, decks: { ...s.tombstones.decks, [episodeId]: now } },
    }
  })
}

export function rateCard(id: string, rating: Rating, now = Date.now()) {
  setState(
    (s) => {
      const card = s.cards[id]
      if (!card) return s
      const next = { ...schedule(card, rating, now), updatedAt: now }
      const key = dayKey(now)
      const today = s.days[key] || { reviews: 0, learned: 0 }
      const log: ReviewLog = {
        id: uuid(),
        cardId: id,
        rating,
        stateBefore: card.state,
        intervalBefore: card.interval,
        intervalAfter: next.interval,
        reviewedAt: now,
        day: key,
      }
      return {
        ...s,
        cards: { ...s.cards, [id]: next },
        days: {
          ...s.days,
          [key]: {
            reviews: today.reviews + 1,
            learned: today.learned + (card.state === 'new' ? 1 : 0),
          },
        },
        pendingLogs: logReviews ? [...s.pendingLogs, log] : s.pendingLogs,
      }
    },
    { cardId: id },
  )
}

/**
 * "I've forgotten this one" from the word list: treat it like an "Again"
 * answer, but due right away so the next session picks it up. It is not a
 * review, so the daily counts and the review count stay as they were.
 */
export function relearnCard(id: string, now = Date.now()) {
  setState(
    (s) => {
      const card = s.cards[id]
      if (!card || card.state === 'new') return s
      const next = schedule(card, 'again', now)
      return {
        ...s,
        cards: {
          ...s.cards,
          [id]: { ...next, reps: card.reps, lastReview: card.lastReview, due: now, updatedAt: now },
        },
      }
    },
    { cardId: id },
  )
}

/** Record that a step of an episode's lesson loop is done (never for Top 1000 decks). A step already done keeps its time. */
export function markLesson(episodeId: number, step: LessonStep, now = Date.now()) {
  if (isCoreDeck(episodeId)) return
  setState((s) => {
    if (s.lessons[episodeId]?.[step] !== undefined) return s
    return {
      ...s,
      lessons: { ...s.lessons, [episodeId]: { ...s.lessons[episodeId], [step]: now } },
    }
  })
}

/** The episode's audio played to the end: mark the listening step that stands for. */
export function listenedTo(episodeId: number, now = Date.now()) {
  const step = listenStepAfter(state.lessons[episodeId])
  if (step) markLesson(episodeId, step, now)
}

export function updateSettings(patch: Partial<Settings>, now = Date.now()) {
  setState((s) => {
    const keys = Object.keys(patch) as (keyof Settings)[]
    if (keys.every((key) => s.settings[key] === patch[key])) return s
    return { ...s, settings: { ...s.settings, ...patch }, settingsUpdatedAt: now }
  })
}

/** Wipe the study progress on every device of the account (settings stay). */
export function resetProgress(now = Date.now()) {
  setState(
    (s) => ({
      ...DEFAULT_STATE,
      settings: s.settings,
      settingsUpdatedAt: s.settingsUpdatedAt,
      resetAt: now,
    }),
    { replace: true },
  )
}

/** Forget this device's copy (sign-out, or another account signing in). Not a reset. */
export function clearLocalProgress() {
  setState(() => ({ ...DEFAULT_STATE }), { remote: true, replace: true })
  return flushSrs()
}

// ---------------------------------------------------------------------------
// Selectors — pure reads over a state snapshot.

/** Consecutive days with at least one review, ending today (or yesterday). */
export function streakOf(s: SrsState, now: number): number {
  let cursor = s.days[dayKey(now)]?.reviews ? now : addDays(now, -1)
  let streak = 0
  while (s.days[dayKey(cursor)]?.reviews) {
    streak++
    cursor = addDays(cursor, -1)
  }
  return streak
}

/** New cards today still allows when studying the whole garden. */
export function newCardsLeft(s: SrsState, now: number): number {
  const limit = s.settings.newPerDay
  if (limit === null) return Infinity
  return Math.max(0, limit - (s.days[dayKey(now)]?.learned ?? 0))
}

/** The first step of the loop not done yet; null once all four are. */
export function nextLessonStep(progress: LessonProgress | undefined): LessonStep | null {
  return LESSON_STEPS.find((step) => progress?.[step] === undefined) ?? null
}

/**
 * The step that listening to the whole episode completes: the first listen,
 * or the listen again once the words have been reviewed. Otherwise none.
 */
export function listenStepAfter(progress: LessonProgress | undefined): LessonStep | null {
  if (progress?.listen === undefined) return 'listen'
  if (progress.review !== undefined && progress.relisten === undefined) return 'relisten'
  return null
}

/**
 * Two copies of an episode's progress as one. Steps only ever get done, so
 * the merge is the later time of each step, whatever order copies arrive in;
 * steps from before a reset are dropped.
 */
export function mergeLesson(
  a: LessonProgress | undefined,
  b: LessonProgress | undefined,
  resetAt: number | null,
): LessonProgress {
  const merged: LessonProgress = {}
  for (const step of LESSON_STEPS) {
    const time = Math.max(a?.[step] ?? -1, b?.[step] ?? -1)
    if (time >= 0 && time >= (resetAt ?? 0)) merged[step] = time
  }
  return merged
}

/** The latest step time: when the progress last changed. */
const lessonTime = (progress: LessonProgress) =>
  Math.max(0, ...LESSON_STEPS.map((step) => progress[step] ?? 0))

/** Apply the current Top 1000 selection to existing cards without wiping their reviews. */
export function studyCards(s: SrsState, episodeId: number | null = null): StoredCard[] {
  return Object.values(s.cards).filter((card) => {
    const selected = isCoreStudyWord(card.id)
    if (episodeId !== null) {
      return card.episodeIds.includes(episodeId) && (selected || !isCoreDeck(episodeId))
    }
    return selected || !card.episodeIds.length || card.episodeIds.some((id) => !isCoreDeck(id))
  })
}

/**
 * Counts per garden stage, optionally for one episode, plus what is due and
 * what could be studied ahead of schedule (studied, but not due yet).
 */
export function summarize(s: SrsState, now: number, episodeId: number | null = null): Summary {
  const counts: Summary = {
    seed: 0,
    sprout: 0,
    bud: 0,
    bloom: 0,
    total: 0,
    due: 0,
    ahead: 0,
    freshToday: 0,
  }
  for (const card of studyCards(s, episodeId)) {
    counts[stageOf(card)]++
    counts.total++
    if (isDue(card, now)) counts.due++
    else if (card.state !== 'new') counts.ahead++
  }
  // One episode's study is a deliberate choice and is not capped (see buildQueue).
  counts.freshToday = episodeId === null ? Math.min(counts.seed, newCardsLeft(s, now)) : counts.seed
  return counts
}

/**
 * Card ids for a study session: everything due, oldest first, with every new
 * card woven in — one after every few reviews, so a session is never a wall of
 * unfamiliar words at the end. Across the whole garden, new cards stop at the daily cap
 * (settings.newPerDay); one episode's session takes all of its new cards.
 *
 * When nothing is due and nothing is new, the session reviews ahead instead:
 * the studied cards, soonest-due first. So there is always something to study.
 */
export function buildQueue(s: SrsState, now: number, episodeId: number | null = null): string[] {
  const inScope = studyCards(s, episodeId)
  const due = inScope.filter((c) => isDue(c, now)).sort((a, b) => a.due - b.due)
  const fresh = inScope
    .filter((c) => c.state === 'new')
    .sort((a, b) => a.addedAt - b.addedAt)
    .slice(0, episodeId === null ? newCardsLeft(s, now) : Infinity)

  const queue: string[] = []
  let d = 0
  let n = 0
  while (d < due.length || n < fresh.length) {
    for (let k = 0; k < 3 && d < due.length; k++) queue.push(due[d++].id)
    if (n < fresh.length) queue.push(fresh[n++].id)
  }
  if (queue.length) return queue

  return inScope
    .filter((c) => c.state !== 'new')
    .sort((a, b) => a.due - b.due)
    .map((c) => c.id)
}

/**
 * Fetch a deck's vocabulary file (an episode's, or a Top 1000 group's) and add
 * it as a deck. Resolves to the number of words in the file; throws if there is none.
 */
export async function addDeckById(id: number): Promise<number> {
  const res = await fetch(vocabFile(id))
  if (!res.ok) throw new Error('Vocabulary missing')
  const entries: unknown = await res.json()
  if (!Array.isArray(entries)) throw new Error('Vocabulary missing')
  // An older cached file can still contain the unfiltered Top 1000 entries.
  const selected = isCoreDeck(id)
    ? entries.filter((entry) => isCoreStudyWord(cardId(entry?.word)))
    : entries
  if (selected.length === 0) throw new Error('Vocabulary empty')
  addDeck(id, selected)
  return selected.length
}

export function addEpisodeDeck(episode: Episode): Promise<number> {
  return addDeckById(episode.id)
}

/**
 * Cards saved before the vocab files carried the English definition have no
 * `def` field. Re-read those episodes' files once and fill the content in,
 * leaving the study progress untouched.
 */
let backfillStarted = false
export async function backfillCardContent() {
  if (backfillStarted) return
  backfillStarted = true

  const stale = Object.values(state.cards).filter((c) => !Object.hasOwn(c, 'def'))
  const deckIds = [...new Set(stale.map((c) => c.episodeIds[0]))]
  if (deckIds.length === 0) return

  const content = new Map<string, CardContent>()
  await Promise.all(
    deckIds.map(async (id) => {
      try {
        const res = await fetch(vocabFile(id))
        if (!res.ok) return
        const entries: VocabEntry[] = await res.json()
        for (const entry of entries) {
          const key = cardId(entry.word)
          if (!content.has(key)) content.set(key, cardContent(entry))
        }
      } catch {
        // Offline or missing: the card just keeps showing what it has.
      }
    }),
  )
  if (content.size === 0) return

  setState((s) => {
    const cards = { ...s.cards }
    for (const [id, card] of Object.entries(cards)) {
      if (!Object.hasOwn(card, 'def') && content.has(id)) {
        cards[id] = { ...card, ...content.get(id), updatedAt: Date.now() }
      }
    }
    return { ...s, cards }
  })
}

// ---------------------------------------------------------------------------
// Sync — the protocol is described in sync.ts.

/**
 * This device's changes in the shape POST /sync expects: everything stamped at
 * or after `since` (ms), or everything when `since` is null (first sync).
 * Tombstones and pending logs always go, until a sync confirms them.
 */
export function collectSrsChanges(since: number | null): SrsChanges {
  const s = state
  const changed = (time: number) => since === null || time >= since
  return {
    cards: Object.values(s.cards).filter((card) => changed(card.updatedAt)),
    deletedCards: Object.entries(s.tombstones.cards).map(([id, deletedAt]) => ({ id, deletedAt })),
    decks: s.decks
      .filter((episodeId) => changed(s.deckMeta[episodeId]?.updatedAt ?? 0))
      .map((episodeId) => ({ episodeId, ...s.deckMeta[episodeId] })),
    deletedDecks: Object.entries(s.tombstones.decks).map(([episodeId, deletedAt]) => ({
      episodeId: Number(episodeId),
      deletedAt,
    })),
    settings: changed(s.settingsUpdatedAt)
      ? { ...s.settings, updatedAt: s.settingsUpdatedAt }
      : null,
    reviewLogs: s.pendingLogs,
    resetAt: s.resetAt,
    lessons: Object.entries(s.lessons)
      .filter(([, progress]) => changed(lessonTime(progress)))
      .map(([episodeId, progress]) => ({ episodeId: Number(episodeId), ...progress })),
  }
}

/**
 * Merge a /sync response. `sent` is what collectSrsChanges returned for that
 * request: what it carried is cleared, while edits made during the request stay
 * for the next push. A remote record wins unless the local one is newer.
 */
export function applySyncResult(sent: SrsChanges, response: SyncResponse) {
  const { changes } = response
  setState(
    (s) => {
      const cards = { ...s.cards }
      const cardTombstones = { ...s.tombstones.cards }
      const cardTime = (id: string) => cards[id]?.updatedAt ?? cardTombstones[id] ?? -1
      for (const card of changes.cards) {
        if (card.updatedAt < cardTime(card.id)) continue
        cards[card.id] = card
        delete cardTombstones[card.id]
      }
      for (const { id, deletedAt } of changes.deletedCards) {
        if (deletedAt < cardTime(id)) continue
        delete cards[id]
        delete cardTombstones[id]
      }

      let decks = [...s.decks]
      const deckMeta = { ...s.deckMeta }
      const deckTombstones = { ...s.tombstones.decks }
      const deckTime = (episodeId: number) =>
        deckMeta[episodeId]?.updatedAt ?? deckTombstones[episodeId] ?? -1
      for (const { episodeId, addedAt, updatedAt } of changes.decks) {
        if (updatedAt < deckTime(episodeId)) continue
        deckMeta[episodeId] = { addedAt, updatedAt }
        delete deckTombstones[episodeId]
        if (!decks.includes(episodeId)) decks.push(episodeId)
      }
      for (const { episodeId, deletedAt } of changes.deletedDecks) {
        if (deletedAt < deckTime(episodeId)) continue
        delete deckMeta[episodeId]
        delete deckTombstones[episodeId]
        decks = decks.filter((e) => e !== episodeId)
      }

      const lessons = { ...s.lessons }
      // An episode left with no step (a reset) is dropped rather than kept empty.
      const putLesson = (episodeId: number, progress: LessonProgress) => {
        if (Object.keys(progress).length) lessons[episodeId] = progress
        else delete lessons[episodeId]
      }
      for (const { episodeId, ...remote } of changes.lessons ?? []) {
        putLesson(episodeId, mergeLesson(lessons[episodeId], remote, s.resetAt))
      }

      let { settings, settingsUpdatedAt, resetAt } = s
      if (changes.settings && changes.settings.updatedAt > settingsUpdatedAt) {
        const { autoSpeak, lastEpisodeId } = changes.settings
        // A server from before the cap sends no newPerDay: keep ours.
        const newPerDay =
          changes.settings.newPerDay === undefined ? settings.newPerDay : changes.settings.newPerDay
        settings = { ...settings, autoSpeak, lastEpisodeId, newPerDay }
        settingsUpdatedAt = changes.settings.updatedAt
      }

      // Another device reset the progress: drop whatever predates it here too.
      if (response.resetAt !== null && response.resetAt > (resetAt ?? -1)) {
        resetAt = response.resetAt
        for (const [id, card] of Object.entries(cards)) {
          if (card.updatedAt < resetAt) delete cards[id]
        }
        for (const episodeId of decks) {
          if (deckMeta[episodeId].updatedAt < resetAt) delete deckMeta[episodeId]
        }
        decks = decks.filter((episodeId) => episodeId in deckMeta)
        for (const [episodeId, progress] of Object.entries(lessons)) {
          putLesson(Number(episodeId), mergeLesson(progress, undefined, resetAt))
        }
      }

      for (const { id, deletedAt } of sent.deletedCards) {
        if (cardTombstones[id] === deletedAt) delete cardTombstones[id]
      }
      for (const { episodeId, deletedAt } of sent.deletedDecks) {
        if (deckTombstones[episodeId] === deletedAt) delete deckTombstones[episodeId]
      }
      const sentLogs = new Set(sent.reviewLogs.map((log) => log.id))
      const pendingLogs = s.pendingLogs.filter((log) => !sentLogs.has(log.id))

      // The server's counts cover every device; add what is still unpushed here.
      const days: Record<string, DayCounts> = {}
      for (const [day, counts] of Object.entries(response.days)) days[day] = { ...counts }
      for (const log of pendingLogs) {
        const today = days[log.day] || { reviews: 0, learned: 0 }
        days[log.day] = {
          reviews: today.reviews + 1,
          learned: today.learned + (log.stateBefore === 'new' ? 1 : 0),
        }
      }

      return {
        ...s,
        cards,
        decks,
        deckMeta,
        settings,
        settingsUpdatedAt,
        days,
        tombstones: { cards: cardTombstones, decks: deckTombstones },
        pendingLogs,
        resetAt,
        lessons,
      }
    },
    { remote: true },
  )
}
