import {
  PropsWithChildren,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { tracks as library } from '../data/library'
import { PlaybackState, Track } from '../types'

interface PlayerContextShape extends PlaybackState {
  play: (track: Track, queue?: Track[]) => void
  toggle: () => void
  pause: () => void
  seek: (time: number) => void
  setVolume: (value: number) => void
  playNext: () => void
  playPrev: () => void
  toggleLike: (id: string) => void
}

const PlayerContext = createContext<PlayerContextShape | null>(null)
const POSITIONS_KEY = 'player:resume-times'
const LIKES_KEY = 'player:liked-ids'

const defaultState: PlaybackState = {
  queue: library,
  isPlaying: false,
  progress: 0,
  duration: 0,
  volume: 0.9,
  resumeTimes: {},
  liked: new Set(),
}

export function PlayerProvider({ children }: PropsWithChildren) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [state, setState] = useState<PlaybackState>(defaultState)
  const [queue, setQueue] = useState<Track[]>(library)
  const [currentTrack, setCurrentTrack] = useState<Track | undefined>(undefined)

  useEffect(() => {
    const audio = new Audio()
    audio.preload = 'auto'
    audio.volume = defaultState.volume
    audioRef.current = audio

    const savedPositions = localStorage.getItem(POSITIONS_KEY)
    const savedLikes = localStorage.getItem(LIKES_KEY)

    setState((prev) => ({
      ...prev,
      resumeTimes: savedPositions ? JSON.parse(savedPositions) : {},
      liked: savedLikes ? new Set(JSON.parse(savedLikes)) : new Set(),
    }))

    const onTimeUpdate = () => {
      if (!audioRef.current) return
      const active = currentTrack
      const progress = audioRef.current.currentTime
      const duration = audioRef.current.duration || state.duration

      setState((prev) => ({
        ...prev,
        progress,
        duration,
        resumeTimes:
          active && progress
            ? { ...prev.resumeTimes, [active.id]: progress }
            : prev.resumeTimes,
      }))
    }

    const onEnded = () => {
      playNext()
    }

    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('ended', onEnded)

    return () => {
      audio.pause()
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('ended', onEnded)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    localStorage.setItem(POSITIONS_KEY, JSON.stringify(state.resumeTimes))
  }, [state.resumeTimes])

  useEffect(() => {
    localStorage.setItem(LIKES_KEY, JSON.stringify(Array.from(state.liked)))
  }, [state.liked])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = state.volume
  }, [state.volume])

  const loadTrack = useCallback(
    async (track: Track, startPaused = false) => {
      const audio = audioRef.current
      if (!audio) return

      const startTime = state.resumeTimes[track.id] ?? 0
      setCurrentTrack(track)
      setState((prev) => ({
        ...prev,
        currentTrack: track,
        progress: startTime,
        duration: track.duration,
      }))

      audio.src = track.audioUrl
      audio.currentTime = startTime

      if (startPaused) {
        audio.pause()
        setState((prev) => ({ ...prev, isPlaying: false }))
        return
      }

      try {
        await audio.play()
        setState((prev) => ({ ...prev, isPlaying: true }))
      } catch (err) {
        console.warn('Playback blocked', err)
      }
    },
    [state.resumeTimes],
  )

  const play = useCallback(
    (track: Track, nextQueue: Track[] = queue) => {
      setQueue(nextQueue)
      void loadTrack(track)
    },
    [loadTrack, queue],
  )

  const toggle = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    if (!currentTrack) {
      play(queue[0], queue)
      return
    }

    if (audio.paused) {
      void audio.play()
      setState((prev) => ({ ...prev, isPlaying: true }))
    } else {
      audio.pause()
      setState((prev) => ({ ...prev, isPlaying: false }))
    }
  }, [currentTrack, play, queue])

  const pause = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.pause()
    setState((prev) => ({ ...prev, isPlaying: false }))
  }, [])

  const seek = useCallback((time: number) => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = time
    setState((prev) => ({ ...prev, progress: time }))
  }, [])

  const setVolume = useCallback((value: number) => {
    setState((prev) => ({ ...prev, volume: value }))
  }, [])

  const playNext = useCallback(() => {
    if (!currentTrack) {
      play(queue[0], queue)
      return
    }
    const idx = queue.findIndex((t) => t.id === currentTrack.id)
    const next = queue[(idx + 1) % queue.length]
    if (next) {
      play(next, queue)
    }
  }, [currentTrack, play, queue])

  const playPrev = useCallback(() => {
    if (!currentTrack) return
    const idx = queue.findIndex((t) => t.id === currentTrack.id)
    const prevIndex = (idx - 1 + queue.length) % queue.length
    const prev = queue[prevIndex]
    if (prev) {
      play(prev, queue)
    }
  }, [currentTrack, play, queue])

  const toggleLike = useCallback((id: string) => {
    setState((prev) => {
      const liked = new Set(prev.liked)
      if (liked.has(id)) {
        liked.delete(id)
      } else {
        liked.add(id)
      }
      return { ...prev, liked }
    })
  }, [])

  const value = useMemo<PlayerContextShape>(
    () => ({
      ...state,
      currentTrack,
      queue,
      play,
      toggle,
      pause,
      seek,
      setVolume,
      playNext,
      playPrev,
      toggleLike,
    }),
    [currentTrack, pause, play, playNext, playPrev, queue, seek, setVolume, state, toggle, toggleLike],
  )

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
}

export function usePlayer() {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider')
  return ctx
}
