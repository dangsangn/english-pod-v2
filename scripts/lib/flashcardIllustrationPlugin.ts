import type { Plugin } from 'vite'
import { flashcardIllustrationEntries } from '../../src/lib/flashcardIllustrations.ts'
import {
  ILLUSTRATION_BUCKET_COUNT,
  illustrationBucket,
} from '../../src/lib/flashcardIllustrationBucket.ts'
import type { Illustration } from '../../src/lib/flashcardIllustrationBucket.ts'

const catalogueId = 'virtual:flashcard-illustrations'
const bucketPrefix = 'virtual:flashcard-art-'

export function flashcardIllustrationPlugin(): Plugin {
  const buckets = Array.from(
    { length: ILLUSTRATION_BUCKET_COUNT },
    () => Object.create(null) as Record<string, Illustration>,
  )
  for (const [key, art] of flashcardIllustrationEntries()) {
    buckets[illustrationBucket(key)][key] = art
  }

  return {
    name: 'flashcard-illustrations',
    resolveId(id) {
      if (id === catalogueId || id.startsWith(bucketPrefix)) return '\0' + id
    },
    load(id) {
      if (id === '\0' + catalogueId) {
        const imports = buckets.map((_, index) => '() => import("' + bucketPrefix + index + '")')
        return 'export default [' + imports.join(',') + ']'
      }
      if (!id.startsWith('\0' + bucketPrefix)) return
      const bucket = buckets[Number(id.slice(bucketPrefix.length + 1))]
      if (bucket) return 'export default ' + JSON.stringify(bucket)
    },
  }
}
