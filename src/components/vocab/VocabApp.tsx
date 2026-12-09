import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { ChevronLeft, Headphones } from 'lucide-react'
import ThemeToggle from '../ThemeToggle'
import PronunciationCredit from '../PronunciationCredit'
import { navigate } from '../../lib/hooks'
import { isCoreDeck } from '../../lib/coreDecks'
import { backfillCardContent } from '../../lib/srsStore'
import VocabHome from './VocabHome'
import DeckBrowser from './DeckBrowser'
import GameSession from './GameSession'
import StudySession from './StudySession'
import WordList from './WordList'
import type { Episode } from '../../types'

interface VocabAppProps {
  route: string
  episodes: Episode[]
  onOpenEpisode: (id: number) => void
}

// Full-screen vocabulary area, laid over the podcast view so audio keeps
// playing underneath. Sub-pages live in the hash (#vocab, #vocab/decks,
// #vocab/words/<filter>, #vocab/episode/<id>, #vocab/study, #vocab/study/<episodeId>,
// #vocab/play, #vocab/play/<episodeId>, and #vocab/study/<episodeId>/lesson and
// #vocab/play/<episodeId>/lesson when opened from the lesson bar) so the browser back button works.
export default function VocabApp({ route, episodes, onOpenEpisode }: VocabAppProps) {
  const [, page, param, mode] = route.split('/')

  useEffect(() => {
    backfillCardContent()
  }, [])

  if (page === 'study' || page === 'play') {
    const episodeId = param ? Number(param) : null
    const Session = page === 'play' ? GameSession : StudySession
    const lessonStep = mode === 'lesson' ? (page === 'play' ? 'review' : 'preview') : undefined
    return (
      <Shell>
        <Session
          // A new scope is a new session: remount rather than patch state.
          key={route}
          episodeId={episodeId}
          episode={episodes.find((e) => e.id === episodeId)}
          lessonStep={lessonStep}
          // From the lesson bar, back to the episode page it came from.
          onExit={() => navigate(lessonStep ? '' : 'vocab')}
        />
      </Shell>
    )
  }

  const isSubPage = page === 'decks' || page === 'words' || page === 'episode'
  const deckId = page === 'episode' ? Number(param) : null
  const episode = deckId !== null ? episodes.find((e) => e.id === deckId) : null
  const coreDeckId = deckId !== null && isCoreDeck(deckId) ? deckId : null

  return (
    <Shell>
      <header className='sticky top-0 z-10 bg-[#fbf6ef]/85 dark:bg-zinc-950/85 backdrop-blur-xl'>
        <div className='max-w-2xl mx-auto px-4 h-16 flex items-center justify-between gap-3'>
          {isSubPage ? (
            <button
              type='button'
              onClick={() => navigate('vocab')}
              className='flex items-center gap-1 -ml-2 px-2 py-1.5 rounded-full text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/10'
            >
              <ChevronLeft size={18} /> Vườn từ vựng
            </button>
          ) : (
            <button
              type='button'
              onClick={() => navigate('')}
              className='flex items-center gap-2 -ml-2 px-3 py-1.5 rounded-full text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/10'
            >
              <Headphones size={16} /> Podcast
            </button>
          )}
          <ThemeToggle />
        </div>
      </header>

      {page === 'decks' ? (
        <DeckBrowser episodes={episodes} onOpenEpisode={onOpenEpisode} />
      ) : episode || coreDeckId !== null ? (
        <WordList
          key={route}
          episode={episode}
          coreDeckId={coreDeckId}
          onOpenEpisode={onOpenEpisode}
        />
      ) : page === 'words' ? (
        <WordList key={route} initialFilter={param} onOpenEpisode={onOpenEpisode} />
      ) : (
        <VocabHome episodes={episodes} onOpenEpisode={onOpenEpisode} />
      )}
    </Shell>
  )
}

// overflow-x-hidden: a flashcard flying off-screen must not grow the page
// sideways, or a horizontal scrollbar flickers in for the length of the animation.
function Shell({ children }: { children: ReactNode }) {
  return (
    <div className='fixed inset-0 z-[60] overflow-y-auto overflow-x-hidden bg-[#fbf6ef] dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 vocab-fade-in'>
      {children}
      <div className='text-center empty:hidden'>
        <PronunciationCredit />
      </div>
    </div>
  )
}
