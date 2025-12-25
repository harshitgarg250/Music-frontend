import { Heart, Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react'
import { useMemo } from 'react'
import { cn, formatDuration, percent } from '../../lib/utils'
import { usePlayer } from '../../state/player-context'
import { Button } from '../ui/button'

export function PlayerBar() {
  const {
    currentTrack,
    isPlaying,
    progress,
    duration,
    seek,
    playPrev,
    playNext,
    toggle,
    volume,
    setVolume,
    liked,
    toggleLike,
    resumeTimes,
  } = usePlayer()

  const resumeLabel = useMemo(() => {
    if (!currentTrack) return ''
    const last = resumeTimes[currentTrack.id]
    if (!last) return ''
    return `Resumed at ${formatDuration(last)}`
  }, [currentTrack, resumeTimes])

  return (
    <div className="glass-panel fixed bottom-4 left-1/2 z-20 flex w-[min(1080px,95vw)] -translate-x-1/2 flex-col gap-3 rounded-2xl p-4 shadow-soft">
      <div className="flex items-center gap-4">
        <div className="h-14 w-14 overflow-hidden rounded-xl border border-border/70 bg-foreground/5">
          {currentTrack ? (
            <img
              src={currentTrack.coverUrl}
              alt={currentTrack.title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : null}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm text-foreground/70">
            {currentTrack ? currentTrack.artist : 'Idle player'}
          </p>
          <p className="truncate text-base font-semibold text-foreground">
            {currentTrack ? currentTrack.title : 'Pick something to play'}
          </p>
          {resumeLabel ? (
            <p className="text-xs text-accent/90">{resumeLabel}</p>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={playPrev} aria-label="previous track">
            <SkipBack size={18} />
          </Button>
          <Button variant="default" size="icon" onClick={toggle} aria-label={isPlaying ? 'pause' : 'play'}>
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </Button>
          <Button variant="ghost" size="icon" onClick={playNext} aria-label="next track">
            <SkipForward size={18} />
          </Button>
        </div>
        <Button
          variant="ghost"
          size="icon"
          aria-label="toggle like"
          onClick={() => currentTrack && toggleLike(currentTrack.id)}
        >
          <Heart
            size={18}
            className={cn(
              liked.has(currentTrack?.id ?? '') ? 'fill-accent text-accent' : 'text-foreground/70',
            )}
          />
        </Button>
        <div className="flex items-center gap-2 w-[180px]">
          <Volume2 size={16} className="text-foreground/60" />
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="h-1 w-full cursor-pointer appearance-none bg-foreground/20 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 text-xs text-foreground/60">
        <span className="tabular-nums">{formatDuration(progress)}</span>
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={1}
          value={progress}
          onChange={(e) => seek(Number(e.target.value))}
          className="h-1 flex-1 cursor-pointer appearance-none bg-foreground/20 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent"
        />
        <div className="flex min-w-[48px] items-center justify-between gap-2">
          <span className="tabular-nums">{formatDuration(duration || 0)}</span>
          <span className="text-[10px] text-foreground/50">{Math.round(percent(progress, duration))}%</span>
        </div>
      </div>
    </div>
  )
}
