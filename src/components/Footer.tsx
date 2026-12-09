import PronunciationCredit from './PronunciationCredit'

export default function Footer() {
  return (
    <div className='flex items-center justify-center gap-3 text-center text-sm text-gray-600 dark:text-gray-400 mb-2 md:mb-4 md:text-xl'>
      <span>Work hard, dream big!</span>
      <PronunciationCredit />
    </div>
  )
}
