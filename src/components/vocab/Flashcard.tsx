import { useEffect, useRef, useState } from 'react'
import type { MouseEvent, PointerEvent, ReactNode, SyntheticEvent } from 'react'
import { Check, Layers, RotateCcw, Volume2 } from 'lucide-react'
import classNames from 'classnames'
import { flashcardImageUrl, useFlashcardArt } from '../../lib/flashcardArt'
import { isLeech, stageOf } from '../../lib/srs'
import type { RelatedWord } from '../../types'
import type { StoredCard } from '../../lib/srsStore'
import { speakWord } from '../../lib/speech'
import { STAGE_BY_KEY } from './stages'
import type { StageStyle } from './stages'
import type { Example } from '../../lib/examples'
import FloatingCard from '../FloatingCard'
import ExampleSentence from './ExampleSentence'
import RelatedList from './RelatedList'
import LeechBadge from './LeechBadge'
import StageBadge from './StageBadge'

const SWIPE_THRESHOLD = 100 // px of horizontal drag that counts as an answer
// px of movement still treated as a tap. A finger drifts several px during a
// tap; at 6 px, taps on a revealed card often counted as aborted swipes.
const TAP_SLOP = 12
const MAX_TILT = 15 // deg; the tilt follows the drag but must not spin the card
const SWIPE_DURATION = 180

interface Drag {
  pointerId: number
  x: number
  y: number
  moved: boolean
  offset: number
  frame: number
}

/** The two answers a flashcard gives by itself. */
type CardAnswer = 'good' | 'again'

interface FlashcardProps {
  card: StoredCard
  flipped: boolean
  canSwipe: boolean
  /** Shown on the back under the definition. */
  example?: Example | null
  /** Top 1000 words: shown in the card's Từ liên quan popup. */
  synonyms?: RelatedWord[]
  /** Top 1000 words: shown in the card's Từ liên quan popup, after the synonyms. */
  collocations?: RelatedWord[]
  onFlip: () => void
  onAnswer: (rating: CardAnswer) => void
}

/**
 * `onAnswer` receives 'good' (Đã thuộc) or 'again' (Chưa thuộc), from a swipe
 * or from the buttons at the bottom of the card.
 */
export default function Flashcard({
  card,
  flipped,
  canSwipe,
  example,
  synonyms,
  collocations,
  onFlip,
  onAnswer,
}: FlashcardProps) {
  const [failedImage, setFailedImage] = useState<string | null>(null)
  const swipe = useRef<HTMLDivElement>(null)
  const feedback = useRef<HTMLDivElement>(null)
  const drag = useRef<Drag | null>(null)
  const answerTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (drag.current) cancelAnimationFrame(drag.current.frame)
      if (answerTimer.current !== null) window.clearTimeout(answerTimer.current)
    }
  }, [])

  const stage = STAGE_BY_KEY[stageOf(card)]
  const illustration = useFlashcardArt(card.word, card.def)

  const moveCard = (offset: number, animate: boolean) => {
    if (!swipe.current || !feedback.current) return
    const tilt = Math.max(-MAX_TILT, Math.min(MAX_TILT, offset / 18))
    swipe.current.style.transition = animate ? `transform ${SWIPE_DURATION}ms ease-out` : ''
    swipe.current.style.transform = offset
      ? `translate3d(${offset}px, 0, 0) rotate(${tilt}deg)`
      : ''
    feedback.current.style.opacity = String(Math.min(1, Math.abs(offset) / SWIPE_THRESHOLD))
    if (offset) {
      const direction = offset > 0 ? 'good' : 'again'
      if (feedback.current.dataset.direction !== direction) {
        feedback.current.dataset.direction = direction
      }
    }
  }

  const endDrag = () => {
    if (!drag.current) return
    cancelAnimationFrame(drag.current.frame)
    drag.current = null
  }

  // Let the card fly off before answering; the parent then remounts us.
  const flyOut = (rating: CardAnswer) => {
    if (answerTimer.current !== null) return
    endDrag()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onAnswer(rating)
      return
    }
    moveCard((rating === 'good' ? 1 : -1) * window.innerWidth, true)
    answerTimer.current = window.setTimeout(() => onAnswer(rating), SWIPE_DURATION)
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || e.button !== 0 || drag.current || answerTimer.current !== null) return
    drag.current = {
      pointerId: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      moved: false,
      offset: 0,
      frame: 0,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const active = drag.current
    if (!active || active.pointerId !== e.pointerId) return
    const moved = e.clientX - active.x
    if (Math.abs(moved) >= TAP_SLOP || Math.abs(e.clientY - active.y) >= TAP_SLOP) {
      active.moved = true
    }
    if (!canSwipe) return
    const offset = Math.abs(moved) < TAP_SLOP ? 0 : moved
    if (offset === active.offset) return
    active.offset = offset
    if (!active.frame) {
      active.frame = requestAnimationFrame(() => {
        active.frame = 0
        moveCard(active.offset, false)
      })
    }
  }

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const active = drag.current
    if (!active || active.pointerId !== e.pointerId) return
    const moved = e.clientX - active.x
    endDrag()

    if (!active.moved && Math.abs(moved) < TAP_SLOP && Math.abs(e.clientY - active.y) < TAP_SLOP) {
      onFlip()
      return
    }
    if (canSwipe && Math.abs(moved) >= SWIPE_THRESHOLD) {
      flyOut(moved > 0 ? 'good' : 'again')
    } else if (swipe.current?.style.transform) {
      moveCard(0, true)
    }
  }

  const onPointerCancel = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.pointerId !== e.pointerId) return
    endDrag()
    moveCard(0, true)
  }

  const say = () => speakWord(card.word)

  return (
    <div className='relative mx-auto w-full max-w-md aspect-[3/4] max-h-[64vh] vocab-pop-in'>
      <div
        ref={swipe}
        className='absolute inset-0 touch-pan-y select-none cursor-pointer motion-reduce:transition-none!'
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onLostPointerCapture={onPointerCancel}
      >
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 rounded-[2rem] shadow-2xl shadow-rose-900/10 dark:shadow-black/40'
        />
        <div className='absolute inset-0 perspective-[1400px]'>
          <div
            className={classNames(
              'relative w-full h-full transform-3d will-change-transform transition-transform duration-320 ease-[cubic-bezier(.4,0,.2,1)] motion-reduce:transition-none',
              flipped && 'rotate-y-180',
            )}
          >
            {/* Front: the word and its visual hint. */}
            <Face active={!flipped}>
              <Badges card={card} stage={stage} />
              <div className='flex-1 min-h-0 flex flex-col items-center justify-center text-center gap-3'>
                {illustration !== null && illustration?.file !== failedImage && (
                  <div className='pointer-events-none aspect-square min-h-0 w-36 max-h-[55%] sm:w-44'>
                    {illustration && (
                      <img
                        src={flashcardImageUrl(illustration.file)}
                        alt={illustration.alt}
                        width={256}
                        height={256}
                        className='h-full w-full rounded-2xl object-contain'
                        draggable={false}
                        decoding='async'
                        onError={() => setFailedImage(illustration.file)}
                      />
                    )}
                  </div>
                )}
                <h2 className='text-4xl sm:text-5xl font-bold tracking-tight break-words text-emerald-600 dark:text-emerald-400'>
                  {card.word}
                </h2>
                {card.ipa && (
                  <p className='text-lg text-zinc-400 dark:text-zinc-500'>/{card.ipa}/</p>
                )}
              </div>
              <CardActions onAnswer={flyOut} onSpeak={say} />
              <p
                className={classNames(
                  'mt-2 text-center text-xs text-zinc-400',
                  canSwipe && 'invisible',
                )}
              >
                Chạm thẻ để xem nghĩa
              </p>
            </Face>

            {/* Back: the meaning */}
            <Face active={flipped} className='rotate-y-180 p-5!'>
              <div className='flex items-start justify-between gap-2'>
                <Badges card={card} stage={stage} />
                <RelatedButton
                  active={flipped}
                  synonyms={synonyms ?? []}
                  collocations={collocations ?? []}
                />
              </div>
              {/* min-h-0 + overflow: on a very short screen the content still
                scrolls inside the card rather than overflowing it. */}
              <div className='flex-1 min-h-0 overflow-y-auto flex flex-col justify-center-safe gap-2'>
                <div className='text-center'>
                  <div className='flex items-center justify-center gap-1.5'>
                    <h2 className='text-2xl font-bold tracking-tight break-words text-emerald-600 dark:text-emerald-400'>
                      {card.word}
                    </h2>
                  </div>
                  {(card.ipa || card.type) && (
                    <p className='text-sm text-zinc-400 dark:text-zinc-500'>
                      {card.ipa && `/${card.ipa}/`}
                      {card.ipa && card.type && ' · '}
                      {card.type && <span className='italic'>{card.type}</span>}
                    </p>
                  )}
                  <p className='vi-text mt-1 text-3xl font-bold text-indigo-600 dark:text-indigo-400'>
                    {card.vi}
                  </p>
                </div>
                {/* Definition: the English one, with its Vietnamese (viDef) underneath. */}
                {(card.def || card.viDef) && (
                  <Section label='Definition'>
                    {card.def && (
                      <p className='text-base text-zinc-700 dark:text-zinc-300'>{card.def}</p>
                    )}
                    {card.viDef && (
                      <p className='vi-text text-sm font-medium text-indigo-600 dark:text-indigo-400'>
                        {card.viDef}
                      </p>
                    )}
                  </Section>
                )}
                {example && (
                  <Section label='Example'>
                    <ExampleSentence example={example} active={flipped} />
                  </Section>
                )}
              </div>
              <CardActions onAnswer={flyOut} onSpeak={say} />
            </Face>
          </div>
        </div>

        <div
          ref={feedback}
          hidden={!canSwipe}
          aria-hidden='true'
          className='group pointer-events-none absolute inset-0 opacity-0'
        >
          <span className='absolute top-8 left-8 hidden -rotate-12 rounded-xl border-4 border-emerald-500 px-4 py-1.5 text-2xl font-black tracking-wider text-emerald-500 group-data-[direction=good]:block'>
            ĐÃ THUỘC
          </span>
          <span className='absolute top-8 right-8 hidden rotate-12 rounded-xl border-4 border-rose-500 px-4 py-1.5 text-2xl font-black tracking-wider text-rose-500 group-data-[direction=again]:block'>
            CHƯA THUỘC
          </span>
        </div>
      </div>
    </div>
  )
}

/** Chưa thuộc · Nghe phát âm · Đã thuộc — icon-only, one row. */
function CardActions({
  onAnswer,
  onSpeak,
}: {
  onAnswer: (rating: CardAnswer) => void
  onSpeak: () => void
}) {
  // Pointer-down must not reach the card, or pressing a button would start a
  // drag; click must not reach it either, or it would flip the card.
  const handle = (action: () => void) => (e: MouseEvent) => {
    e.stopPropagation()
    action()
  }
  const stop = (e: SyntheticEvent) => e.stopPropagation()

  return (
    <div
      className='flex-none flex items-center justify-center gap-6'
      onPointerDown={stop}
      onPointerUp={stop}
    >
      <IconButton
        label='Chưa thuộc'
        onClick={handle(() => onAnswer('again'))}
        className='w-14 h-14 bg-rose-50 text-rose-600 border-rose-200 hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-500/30 dark:hover:bg-rose-500/20'
      >
        <RotateCcw size={24} />
      </IconButton>
      <IconButton
        label='Nghe phát âm'
        onClick={handle(onSpeak)}
        className='w-12 h-12 bg-zinc-50 text-zinc-500 border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700 dark:hover:bg-zinc-700'
      >
        <Volume2 size={20} />
      </IconButton>
      <IconButton
        label='Đã thuộc'
        onClick={handle(() => onAnswer('good'))}
        className='w-14 h-14 bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/30 dark:hover:bg-emerald-500/20'
      >
        <Check size={26} />
      </IconButton>
    </div>
  )
}

interface IconButtonProps {
  label: string
  onClick: (e: MouseEvent) => void
  className: string
  children: ReactNode
}

function IconButton({ label, onClick, className, children }: IconButtonProps) {
  return (
    <button
      type='button'
      onClick={onClick}
      title={label}
      aria-label={label}
      className={classNames(
        'rounded-full border flex items-center justify-center active:scale-90 transition',
        className,
      )}
    >
      {children}
    </button>
  )
}

/** A labelled block on the back of the card. */
function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className='w-full max-w-xs mx-auto flex-none text-left'>
      <p className='text-[11px] font-semibold uppercase tracking-wider leading-4 text-zinc-400'>
        {label}
      </p>
      {children}
    </div>
  )
}

/**
 * Synonyms and collocations live behind a chip in the card's top row and open
 * in a floating card, so they never change the card's layout.
 */
function RelatedButton({
  active,
  synonyms,
  collocations,
}: {
  active: boolean
  synonyms: RelatedWord[]
  collocations: RelatedWord[]
}) {
  const button = useRef<HTMLButtonElement>(null)
  const [openAt, setOpenAt] = useState<DOMRect | null>(null)
  if (!active && openAt) setOpenAt(null)
  // Presses here, and in the floating card (React bubbles them through the
  // portal), must neither start a drag nor flip the card.
  const stop = (e: SyntheticEvent) => e.stopPropagation()

  const count = synonyms.length + collocations.length
  if (count === 0) return null

  return (
    // Only stops events; the buttons inside are the controls.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events
    <span className='flex-none' onPointerDown={stop} onPointerUp={stop} onClick={stop}>
      <button
        ref={button}
        type='button'
        aria-expanded={openAt !== null}
        onClick={() =>
          setOpenAt((rect) => (rect ? null : (button.current?.getBoundingClientRect() ?? null)))
        }
        className={classNames(
          'flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors',
          openAt
            ? 'bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-500/20 dark:text-indigo-300 dark:border-indigo-500/30'
            : 'bg-indigo-50 text-indigo-600 border-indigo-100 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/20',
        )}
      >
        <Layers size={13} /> Từ liên quan ({count})
      </button>
      {openAt && (
        <FloatingCard
          rect={openAt}
          width={300}
          label='Từ đồng nghĩa và cụm từ'
          anchor={button}
          placement='below'
          onClose={() => setOpenAt(null)}
        >
          <div className='space-y-3'>
            {synonyms.length > 0 && <RelatedList label='Synonyms' items={synonyms} />}
            {collocations.length > 0 && <RelatedList label='Collocations' items={collocations} />}
          </div>
        </FloatingCard>
      )}
    </span>
  )
}

function Face({
  active,
  className,
  children,
}: {
  active: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div
      inert={!active}
      aria-hidden={!active}
      className={classNames(
        'absolute inset-0 backface-hidden flex flex-col p-6 rounded-[2rem] bg-white dark:bg-zinc-900 border border-black/[0.04] dark:border-white/10',
        className,
      )}
    >
      {children}
    </div>
  )
}

function Badges({ card, stage }: { card: StoredCard; stage: StageStyle }) {
  return (
    <div className='flex flex-wrap gap-1.5'>
      <StageBadge stage={stage} isNew={card.state === 'new'} />
      {isLeech(card) && <LeechBadge />}
    </div>
  )
}
