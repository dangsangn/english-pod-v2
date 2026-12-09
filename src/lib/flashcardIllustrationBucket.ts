export interface Illustration {
  file: string
  alt: string
}

export const ILLUSTRATION_BUCKET_COUNT = 64

export function illustrationBucket(key: string): number {
  // FNV-1a distributes common prefixes across buckets. Lookups still use the
  // full normalized sense key, so a collision cannot select the wrong picture.
  let hash = 0x811c9dc5
  for (let index = 0; index < key.length; index++) {
    hash = Math.imul(hash ^ key.charCodeAt(index), 0x01000193)
  }
  return (hash >>> 0) % ILLUSTRATION_BUCKET_COUNT
}
