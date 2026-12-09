import { dictionaryPronunciationEnabled } from '../lib/speech'

export default function PronunciationCredit() {
  if (!dictionaryPronunciationEnabled) return null

  return (
    <a
      className='inline-flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400'
      href='https://www.merriam-webster.com/'
    >
      <img
        src={`${import.meta.env.BASE_URL}merriam-webster.png`}
        alt='Merriam-Webster'
        width={50}
        height={50}
      />
      Vocabulary audio
    </a>
  )
}
