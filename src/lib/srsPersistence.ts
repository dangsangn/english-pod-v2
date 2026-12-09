import type { DayCounts, ReviewLog, SrsState, StoredCard } from './srsStore.ts'

const DATABASE = 'englishpod_srs'
const STORES = ['meta', 'cards', 'days', 'reviewLogs']
export const LEGACY_SRS_KEY = 'englishpod_srs_v1'
const MIGRATED_KEY = 'englishpod_srs_indexeddb'

type Metadata = Omit<SrsState, 'cards' | 'days' | 'pendingLogs'>
type Day = { day: string; counts: DayCounts }

interface LegacySnapshot {
  raw: string | null
  state: SrsState
}

function complete(transaction: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve()
    transaction.onabort = () =>
      reject(transaction.error ?? new Error('IndexedDB transaction aborted'))
  })
}

function read<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE, 1)
    request.onupgradeneeded = () => {
      for (const name of STORES) request.result.createObjectStore(name)
    }
    request.onerror = () => reject(request.error)
    request.onsuccess = () => {
      const database = request.result
      database.onversionchange = () => database.close()
      resolve(database)
    }
  })
}

function metadata(state: SrsState): Metadata {
  return {
    decks: state.decks,
    deckMeta: state.deckMeta,
    settings: state.settings,
    settingsUpdatedAt: state.settingsUpdatedAt,
    tombstones: state.tombstones,
    resetAt: state.resetAt,
    lessons: state.lessons,
  }
}

function replaceSnapshot(transaction: IDBTransaction, state: SrsState, generation: number) {
  for (const name of STORES) transaction.objectStore(name).clear()
  const meta = transaction.objectStore('meta')
  meta.put(metadata(state), 'snapshot')
  meta.put(generation, 'generation')
  const cards = transaction.objectStore('cards')
  for (const card of Object.values(state.cards)) cards.put(card, card.id)
  const days = transaction.objectStore('days')
  for (const [day, counts] of Object.entries(state.days)) days.put({ day, counts }, day)
  const logs = transaction.objectStore('reviewLogs')
  for (const log of state.pendingLogs) logs.put(log, log.id)
}

function patchRecord<T>(
  before: Record<string, T>,
  after: Record<string, T>,
  write: (key: string, value: T | undefined) => void,
) {
  if (before === after) return
  for (const [key, value] of Object.entries(after)) {
    if (before[key] !== value) write(key, value)
  }
  for (const key of Object.keys(before)) {
    if (!Object.hasOwn(after, key)) write(key, undefined)
  }
}

function patchSnapshot(
  transaction: IDBTransaction,
  before: SrsState,
  after: SrsState,
  cardId?: string,
) {
  const cards = transaction.objectStore('cards')
  const writeCard = (id: string, card: StoredCard | undefined) => {
    if (card) cards.put(card, id)
    else cards.delete(id)
  }
  if (cardId !== undefined) writeCard(cardId, after.cards[cardId])
  else patchRecord(before.cards, after.cards, writeCard)

  const days = transaction.objectStore('days')
  patchRecord(before.days, after.days, (day, counts) => {
    if (!counts) days.delete(day)
    else if (
      counts.reviews !== before.days[day]?.reviews ||
      counts.learned !== before.days[day]?.learned
    ) {
      days.put({ day, counts }, day)
    }
  })

  if (before.pendingLogs !== after.pendingLogs) {
    const logs = transaction.objectStore('reviewLogs')
    // A single rating appends one entry, so even a long offline queue does
    // not have to be compared record by record on the next answer.
    if (cardId !== undefined && after.pendingLogs.length === before.pendingLogs.length + 1) {
      const log = after.pendingLogs[before.pendingLogs.length]
      logs.put(log, log.id)
    } else {
      const previous = new Set(before.pendingLogs.map((log) => log.id))
      for (const log of after.pendingLogs) {
        if (!previous.delete(log.id)) logs.put(log, log.id)
      }
      for (const id of previous) logs.delete(id)
    }
  }

  const previousMeta = metadata(before)
  const nextMeta = metadata(after)
  if (
    (Object.keys(nextMeta) as (keyof Metadata)[]).some((key) => previousMeta[key] !== nextMeta[key])
  ) {
    transaction.objectStore('meta').put(nextMeta, 'snapshot')
  }
}

export interface SrsPersistence {
  save(before: SrsState, after: SrsState, replace: boolean, cardId?: string): Promise<void>
  checkGeneration(): Promise<void>
}

export function hasMigratedSrs(): boolean {
  try {
    return localStorage.getItem(MIGRATED_KEY) === '1'
  } catch {
    return false
  }
}

export async function openSrsPersistence(loadLegacy: () => LegacySnapshot) {
  const database = await openDatabase()
  try {
    // Read and, if needed, import under the same exclusive transaction so two
    // tabs opening an old profile cannot both seed IndexedDB.
    const transaction = database.transaction(STORES, 'readwrite', { durability: 'strict' })
    const done = complete(transaction)
    const meta = transaction.objectStore('meta')
    const cards = read<StoredCard[]>(transaction.objectStore('cards').getAll())
    const days = read<Day[]>(transaction.objectStore('days').getAll())
    const logs = read<ReviewLog[]>(transaction.objectStore('reviewLogs').getAll())
    const existingGeneration = read<number | undefined>(meta.get('generation'))
    let imported: LegacySnapshot | undefined
    const snapshot = new Promise<Metadata | undefined>((resolve, reject) => {
      const request = meta.get('snapshot')
      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        const saved = request.result as Metadata | undefined
        if (!saved) {
          try {
            imported = loadLegacy()
            replaceSnapshot(transaction, imported.state, 0)
          } catch (error) {
            transaction.abort()
            reject(error)
            return
          }
        }
        resolve(saved)
      }
    })
    const [saved, savedCards, savedDays, savedLogs, initialGeneration] = await Promise.all([
      snapshot,
      cards,
      days,
      logs,
      existingGeneration,
      done,
    ])
    const state: SrsState = saved
      ? {
          ...saved,
          cards: Object.fromEntries(savedCards.map((card) => [card.id, card])),
          days: Object.fromEntries(savedDays.map(({ day, counts }) => [day, counts])),
          pendingLogs: savedLogs.sort((a, b) => a.reviewedAt - b.reviewedAt),
        }
      : imported!.state

    // Only retire the legacy copy after IndexedDB confirmed the import, and
    // only if another tab has not changed that copy in the meantime.
    try {
      localStorage.setItem(MIGRATED_KEY, '1')
      if (imported?.raw != null && localStorage.getItem(LEGACY_SRS_KEY) === imported.raw) {
        localStorage.removeItem(LEGACY_SRS_KEY)
      }
    } catch {
      // The IndexedDB commit already succeeded.
    }

    let generation = initialGeneration ?? 0
    const requireGeneration = (stored: unknown) => {
      if (stored !== generation) {
        throw new Error('Tiến độ đã đổi ở tab khác. Hãy tải lại trang này.')
      }
    }
    const persistence: SrsPersistence = {
      async save(before, after, replace, cardId) {
        const transaction = database.transaction(STORES, 'readwrite', { durability: 'strict' })
        const done = complete(transaction)
        const request = transaction.objectStore('meta').get('generation')
        let failure: unknown
        request.onsuccess = () => {
          try {
            requireGeneration(request.result)
            if (replace) replaceSnapshot(transaction, after, generation + 1)
            else patchSnapshot(transaction, before, after, cardId)
          } catch (error) {
            failure = error
            transaction.abort()
          }
        }
        try {
          await done
        } catch (error) {
          throw failure ?? error
        }
        if (replace) generation++
      },
      async checkGeneration() {
        const transaction = database.transaction('meta')
        const [stored] = await Promise.all([
          read(transaction.objectStore('meta').get('generation')),
          complete(transaction),
        ])
        requireGeneration(stored)
      },
    }

    return { state, persistence, restored: Boolean(saved || imported?.raw) }
  } catch (error) {
    database.close()
    throw error
  }
}
