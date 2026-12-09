import { useEffect, useState } from 'react'
import loaders from 'virtual:flashcard-illustrations'
import { illustrationBucket } from './flashcardIllustrationBucket'
import type { Illustration } from './flashcardIllustrationBucket'
import { vocabKey } from './vocabKey'

type Bucket = Partial<Record<string, Illustration>>

const loaded = new Map<number, Bucket>()
const pending = new Map<number, Promise<Bucket>>()

function loadBucket(index: number): Promise<Bucket> {
  const cached = loaded.get(index)
  if (cached) return Promise.resolve(cached)
  const request = pending.get(index)
  if (request) return request

  const next = loaders[index]()
    .then(({ default: bucket }) => {
      loaded.set(index, bucket)
      return bucket
    })
    .finally(() => pending.delete(index))
  pending.set(index, next)
  return next
}

export function flashcardImageUrl(file: string): string {
  return `${import.meta.env.BASE_URL}flashcards/${file}.webp`
}

export function useFlashcardArt(word: string, definition: string) {
  const key = vocabKey(word, definition)
  const index = illustrationBucket(key)
  const [result, setResult] = useState(() => {
    const bucket = loaded.get(index)
    return bucket ? { key, art: bucket[key] ?? null } : undefined
  })

  useEffect(() => {
    let active = true
    const finish = (art: Illustration | null) => {
      if (active) {
        setResult((current) =>
          current?.key === key && current.art === art ? current : { key, art },
        )
      }
    }
    loadBucket(index).then(
      (bucket) => finish(bucket[key] ?? null),
      () => finish(null),
    )
    return () => {
      active = false
    }
  }, [index, key])

  return result?.key === key ? result.art : undefined
}

export function prefetchFlashcardArt(word: string, definition: string): () => void {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
  if (connection?.saveData) return () => {}

  let active = true
  const key = vocabKey(word, definition)
  void loadBucket(illustrationBucket(key)).then(
    (bucket) => {
      const art = bucket[key]
      if (!active || !art) return
      const image = new Image()
      image.fetchPriority = 'low'
      image.src = flashcardImageUrl(art.file)
    },
    () => {},
  )
  return () => {
    active = false
  }
}
