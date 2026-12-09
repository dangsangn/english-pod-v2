/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GOOGLE_CLIENT_ID?: string
  readonly VITE_MERRIAM_WEBSTER_PRONUNCIATION?: string
}

declare module 'virtual:flashcard-illustrations' {
  type Illustration = import('./lib/flashcardIllustrationBucket').Illustration
  const loaders: (() => Promise<{ default: Record<string, Illustration> }>)[]
  export default loaders
}
