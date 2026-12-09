import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Repeat,
  ArrowRightCircle,
  FastForward,
  Rewind,
  Loader2,
  AlertTriangle,
  RotateCw,
  MessagesSquare,
} from 'lucide-react'
import type { MouseEvent, Ref } from 'react'
import classNames from 'classnames'
import { getAudioSources, getDialogueSources } from '../lib/audioSources'
import type { Episode } from '../types'

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2]
const SKIP_SECONDS = 10
const KEY_SEEK_SECONDS = 5
type Track = 'full' | 'dialogue'

function formatTime(time: number) {
  if (!time || isNaN(time)) return '0:00'
  const minutes = Math.floor(time / 60)
  const seconds = Math.floor(time % 60)
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export interface AudioPlayerHandle {
  playFullEpisode: () => void
}

interface AudioPlayerProps {
  ref?: Ref<AudioPlayerHandle>
  episode: Episode
  onNext: () => void
  onPrev: () => void
  hasNext: boolean
  hasPrev: boolean
  suspended?: boolean
  autoPlay?: boolean
  onPlayingChange?: (playing: boolean) => void
  /** The episode played to its end (before any loop or move to the next one). */
  onEnded?: (episodeId: number) => void
}

const AudioPlayer = ({
  ref,
  episode,
  onNext,
  onPrev,
  hasNext,
  hasPrev,
  suspended = false,
  // False when the episode was opened for the listener (followed from another
  // device) rather than by them: load it, but wait for the play button.
  autoPlay = true,
  onPlayingChange,
  onEnded,
}: AudioPlayerProps) => {
  const audioRef = useRef<HTMLAudioElement>(null)
  // Read by the load effect, which must not autoplay while suspended.
  const suspendedRef = useRef(suspended)
  // Whether playback was on when the suspension started, to pick it back up.
  const resumeAfterSuspendRef = useRef(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isBuffering, setIsBuffering] = useState(false)
  const [progress, setProgress] = useState(0)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)

  // Feature States
  const [autoPlayNext, setAutoPlayNext] = useState(true)
  const [isLooping, setIsLooping] = useState(false)
  const [playbackRate, setPlaybackRate] = useState(1)

  // Source failover: no single host is reliable, so we walk an ordered list and
  // move to the next one whenever the current URL errors out.
  const [track, setTrack] = useState<Track>('full')
  const isDialogue = track === 'dialogue'
  const sources = isDialogue ? getDialogueSources(episode) : getAudioSources(episode)
  const [sourceIndex, setSourceIndex] = useState(0)
  const [loadFailed, setLoadFailed] = useState(false)
  const [reloadNonce, setReloadNonce] = useState(0)
  const [renderedEpisodeId, setRenderedEpisodeId] = useState(episode.id)
  // Where to pick playback back up after swapping sources mid-listen.
  const resumeRef = useRef({ time: 0, wasPlaying: false })

  // Reset the chain when the episode changes. Done during render rather than in
  // an effect so <audio> never briefly points at the previous episode's
  // fallback URL and kicks off a wasted request.
  if (renderedEpisodeId !== episode.id) {
    setRenderedEpisodeId(episode.id)
    setTrack('full')
    setSourceIndex(0)
    setLoadFailed(false)
    setProgress(0)
    setCurrentTime(0)
    setDuration(0)
  }

  // A new episode starts from the top. Refs may not be written during render,
  // so this is an effect; it is declared before the load effect below, which
  // runs after it in the same commit and so reads the reset value.
  useEffect(() => {
    resumeRef.current = { time: 0, wasPlaying: false }
  }, [episode.id])

  const currentSrc = sources[sourceIndex]

  // (Re)load whenever the active URL changes — new episode, failover, or retry.
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !currentSrc) return

    audio.volume = isMuted ? 0 : volume
    audio.playbackRate = playbackRate
    audio.load()

    const { time, wasPlaying } = resumeRef.current
    // On a fresh episode we attempt autoplay (usually blocked on the very first
    // load, allowed after navigation) unless told not to. On a failover we only
    // resume if the listener was actually playing when the source died.
    const shouldPlay = (sourceIndex === 0 && autoPlay) || wasPlaying

    const onLoadedMetadata = () => {
      resumeRef.current = { time: 0, wasPlaying: false }
      if (time > 0) audio.currentTime = time
      if (!shouldPlay || suspendedRef.current || !audio.paused) return
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false))
    }

    audio.addEventListener('loadedmetadata', onLoadedMetadata, { once: true })
    return () => audio.removeEventListener('loadedmetadata', onLoadedMetadata)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSrc, reloadNonce])

  const handleError = () => {
    // Read the position from state, not from the element: a failed load has
    // already reset audio.currentTime to 0 by the time this fires.
    if (!resumeRef.current.wasPlaying) {
      resumeRef.current = { time: currentTime, wasPlaying: isPlaying }
    }

    if (sourceIndex < sources.length - 1) {
      setSourceIndex(sourceIndex + 1)
      return
    }

    // Out of sources. Stop the spinner — without this it spins forever, which
    // is exactly what users saw when archive.org was unreachable.
    setIsBuffering(false)
    setIsPlaying(false)
    setLoadFailed(true)
  }

  const handleRetry = () => {
    resumeRef.current = { time: currentTime, wasPlaying: true }
    setLoadFailed(false)
    setSourceIndex(0)
    // Forces the load effect to re-run even when sourceIndex is already 0.
    setReloadNonce((n) => n + 1)
  }

  const selectTrack = (nextTrack: Track) => {
    resumeRef.current = { time: 0, wasPlaying: true }
    setTrack(nextTrack)
    setSourceIndex(0)
    setLoadFailed(false)
    setIsPlaying(false)
    setProgress(0)
    setCurrentTime(0)
    setDuration(0)
  }

  const playTrackFromStart = (nextTrack: Track) => {
    const audio = audioRef.current
    if (!audio) return

    if (nextTrack !== track || loadFailed) {
      // Commit the new source before calling play in the tap's call stack (iOS).
      flushSync(() => {
        selectTrack(nextTrack)
        setReloadNonce((n) => n + 1)
      })
    } else {
      audio.currentTime = 0
    }
    audio.play().catch(() => {})
  }

  useImperativeHandle(ref, () => ({
    playFullEpisode() {
      if (isDialogue || audioRef.current?.paused) playTrackFromStart('full')
    },
  }))

  // Volume & Mute effect
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume
    }
  }, [volume, isMuted])

  // Suspended while the vocabulary garden covers the player: pause, and pick
  // playback back up on the way out if it was on when the garden opened.
  useEffect(() => {
    suspendedRef.current = suspended
    const audio = audioRef.current
    if (!audio) return
    if (suspended) {
      resumeAfterSuspendRef.current = !audio.paused
      if (!audio.paused) {
        audio.pause()
        setIsPlaying(false)
      }
    } else if (resumeAfterSuspendRef.current) {
      resumeAfterSuspendRef.current = false
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false))
    }
  }, [suspended])

  // Playback Speed effect
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate
    }
  }, [playbackRate])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch((e) => console.error(e))
    } else {
      audio.pause()
      setIsPlaying(false)
    }
  }

  const handleTimeUpdate = () => {
    if (!audioRef.current) return
    const current = audioRef.current.currentTime
    const dur = audioRef.current.duration
    setCurrentTime(current)
    setDuration(dur)
    if (dur) setProgress((current / dur) * 100)
  }

  const handleSeek = (e: MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current
    if (!audio || !audio.duration) return
    // Measured against the bar itself: offsetX would be relative to whichever
    // child was clicked.
    const bar = e.currentTarget.getBoundingClientRect()
    const fraction = Math.min(1, Math.max(0, (e.clientX - bar.left) / bar.width))
    audio.currentTime = fraction * audio.duration
    setProgress(fraction * 100)
  }

  const skip = (seconds: number) => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = Math.min(audio.duration || 0, Math.max(0, audio.currentTime + seconds))
  }

  const cycleSpeed = () => {
    setPlaybackRate((rate) => SPEEDS[(SPEEDS.indexOf(rate) + 1) % SPEEDS.length])
  }

  const handleEnded = () => {
    if (!isDialogue) onEnded?.(episode.id)
    setIsPlaying(false)
    if (isLooping) {
      // onEnded comes from the element, so it is there.
      const audio = audioRef.current!
      audio.currentTime = 0
      audio.play().catch(() => {})
    } else if (!isDialogue && autoPlayNext && hasNext) {
      onNext()
    }
  }

  return (
    <div className='flex flex-col gap-4'>
      {/* The transcript above is the text alternative; there is no caption track. */}
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <audio
        ref={audioRef}
        src={currentSrc}
        onTimeUpdate={handleTimeUpdate}
        // From the element itself, so pausing from headphones or the lock
        // screen counts too.
        onPlay={() => {
          setIsPlaying(true)
          onPlayingChange?.(true)
        }}
        onPause={() => {
          setIsPlaying(false)
          onPlayingChange?.(false)
        }}
        onEnded={handleEnded}
        onError={handleError}
        onLoadedMetadata={handleTimeUpdate}
        onWaiting={() => setIsBuffering(true)}
        onCanPlay={() => setIsBuffering(false)}
        onLoadStart={() => setIsBuffering(true)}
      />

      {loadFailed && (
        <div className='flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 dark:border-red-900/50 dark:bg-red-950/30'>
          <div className='flex items-center gap-2 text-sm text-red-700 dark:text-red-300'>
            <AlertTriangle size={16} className='shrink-0' />
            <span>
              {isDialogue
                ? 'Không tải được đoạn hội thoại.'
                : 'Couldn’t load this episode from any source.'}
            </span>
          </div>
          <button
            type='button'
            onClick={handleRetry}
            className='flex shrink-0 items-center gap-1.5 rounded-md bg-red-600 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-red-500'
          >
            <RotateCw size={14} />
            Retry
          </button>
        </div>
      )}

      <div className='flex flex-wrap items-center gap-2'>
        <button
          type='button'
          aria-pressed={isDialogue}
          onClick={() => playTrackFromStart('dialogue')}
          className={classNames(
            'inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors',
            isDialogue
              ? 'bg-indigo-600 text-white hover:bg-indigo-700'
              : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25',
          )}
        >
          <MessagesSquare size={16} aria-hidden='true' />
          Play Dialogue
        </button>
        {isDialogue && (
          <button
            type='button'
            onClick={() => playTrackFromStart('full')}
            className='rounded-full px-3 py-1.5 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'
          >
            Full Episode
          </button>
        )}
      </div>

      {/* Progress Bar */}
      <div
        className='w-full group cursor-pointer'
        role='slider'
        tabIndex={0}
        aria-label='Audio progress'
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
        onClick={handleSeek}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') skip(KEY_SEEK_SECONDS)
          else if (e.key === 'ArrowLeft') skip(-KEY_SEEK_SECONDS)
        }}
      >
        <div className='h-1.5 bg-zinc-200 dark:bg-zinc-700/50 rounded-full overflow-hidden relative'>
          <div
            className='h-full bg-indigo-500 from-indigo-500 to-cyan-400 group-hover:from-indigo-400 group-hover:to-cyan-300 transition-all duration-100 absolute top-0 left-0'
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className='flex flex-col md:flex-row items-center justify-between gap-4'>
        {/* Time Display (Left on desktop) */}
        <div className='text-xs text-zinc-500 dark:text-zinc-400 font-mono hidden md:block w-24 md:w-1/3'>
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>

        {/* Main Controls */}
        <div className='flex items-center gap-4 lg:gap-6 md:w-1/3'>
          {/* Skip Buttons */}
          <button
            type='button'
            className='text-zinc-400 hover:text-indigo-600 dark:hover:text-white transition-colors p-2'
            onClick={() => skip(-SKIP_SECONDS)}
            title='-10s'
            aria-label='Back 10 seconds'
          >
            <Rewind size={20} />
          </button>

          {/* Prev Episode */}
          <button
            type='button'
            className={classNames(
              'text-zinc-400 transition-colors p-2',
              hasPrev
                ? 'hover:text-indigo-600 dark:hover:text-white'
                : 'opacity-30 cursor-not-allowed',
            )}
            onClick={onPrev}
            disabled={!hasPrev}
            title='Previous Episode'
            aria-label='Previous Episode'
          >
            <SkipBack size={24} />
          </button>

          {/* Play/Pause */}
          <button
            type='button'
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className='p-4 bg-indigo-600 dark:bg-white text-white dark:text-zinc-900 rounded-full hover:scale-105 transition-transform shadow-lg shadow-indigo-500/30 dark:shadow-white/10'
          >
            {isBuffering ? (
              <Loader2 size={20} className='animate-spin' />
            ) : isPlaying ? (
              <Pause size={20} fill='currentColor' />
            ) : (
              <Play size={20} fill='currentColor' className='ml-1' />
            )}
          </button>

          {/* Next Episode */}
          <button
            type='button'
            className={classNames(
              'text-zinc-400 transition-colors p-2',
              hasNext
                ? 'hover:text-indigo-600 dark:hover:text-white'
                : 'opacity-30 cursor-not-allowed',
            )}
            onClick={onNext}
            disabled={!hasNext}
            title='Next Episode'
            aria-label='Next Episode'
          >
            <SkipForward size={24} />
          </button>

          {/* Skip Forward */}
          <button
            type='button'
            className='text-zinc-400 hover:text-indigo-600 dark:hover:text-white transition-colors p-2'
            onClick={() => skip(SKIP_SECONDS)}
            title='+10s'
            aria-label='Forward 10 seconds'
          >
            <FastForward size={20} />
          </button>
        </div>

        {/* Right Side: Volume & Modes */}
        <div className='flex items-center justify-end gap-4 md:w-1/3'>
          {/* Loop Toggle */}
          <button
            type='button'
            onClick={() => setIsLooping((on) => !on)}
            aria-pressed={isLooping}
            className={classNames(
              'p-2 rounded-lg transition-colors',
              isLooping
                ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30'
                : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300',
            )}
            title='Loop Episode'
            aria-label='Loop Episode'
          >
            <Repeat size={18} />
          </button>

          {/* Autoplay Toggle */}
          <button
            type='button'
            onClick={() => setAutoPlayNext((on) => !on)}
            aria-pressed={autoPlayNext}
            disabled={isDialogue}
            className={classNames(
              'p-2 rounded-lg transition-colors disabled:opacity-40',
              autoPlayNext
                ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30'
                : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300',
            )}
            title='Autoplay Next'
            aria-label='Autoplay Next'
          >
            <ArrowRightCircle size={18} className={autoPlayNext ? '' : 'opacity-50'} />
          </button>

          {/* Playback Speed */}
          <button
            type='button'
            onClick={cycleSpeed}
            className='w-12 text-xs font-bold text-zinc-500 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-white transition-colors border border-zinc-200 dark:border-zinc-700/50 rounded px-1 py-0.5 hover:border-indigo-500 dark:hover:border-indigo-400'
            title='Playback Speed'
            aria-label={`Playback speed ${playbackRate}x`}
          >
            {playbackRate}x
          </button>

          {/* Volume Control */}
          <div className='hidden md:flex items-center gap-2 group'>
            <button
              type='button'
              onClick={() => setIsMuted((muted) => !muted)}
              aria-label={isMuted ? 'Unmute' : 'Mute'}
              className='text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'
            >
              {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
            <div className='w-0 overflow-hidden group-hover:w-20 transition-all duration-300 ease-in-out'>
              <input
                type='range'
                min='0'
                max='1'
                step='0.05'
                value={volume}
                onChange={(e) => {
                  setVolume(parseFloat(e.target.value))
                  setIsMuted(false)
                }}
                className='w-20 h-1 bg-zinc-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-indigo-600 dark:accent-indigo-400'
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Time Display (Visible only on small screens) */}
      <div className='md:hidden flex justify-between text-xs text-zinc-500 dark:text-zinc-400 font-mono px-1'>
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  )
}

export default AudioPlayer
