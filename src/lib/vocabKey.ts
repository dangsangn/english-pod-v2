/** Collapse all whitespace runs (including &nbsp;) and trim. */
export function normalizeText(value: string | null | undefined): string {
  return String(value ?? '')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Lookup key for a (word, definition) sense pair.
 *
 * Joined with a NUL rather than a space so ("a b", "c") and ("a", "b c") cannot
 * collapse onto the same key.
 */
export function vocabKey(word: string, definition: string): string {
  return `${normalizeText(word).toLowerCase()}\u0000${normalizeText(definition).toLowerCase()}`
}
