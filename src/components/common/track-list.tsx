import { Heart, Play, Podcast, Music } from 'lucide-react'
import { useMemo } from 'react'
import { tracks as library } from '../../data/library'
import { usePlayer } from '../../state/player-context'
import { Track } from '../../types'
import { cn, formatDuration } from '../../lib/utils'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'

interface TrackListProps {
  title?: string
  items?: Track[]
  dense?: boolean
}

export function TrackList({ title, items = library, dense = false }: TrackListProps) {
  const { play, resumeTimes, liked, toggleLike } = usePlayer()

  const sorted = useMemo(() => {
    return [...items].sort((a, b) => a.title.localeCompare(b.title))
  }, [items])

  return (
    <div className="space-y-3">
      {title ? <h3 className="section-title">{title}</h3> : null}
      <div className="divide-y divide-border/60 rounded-xl border border-border/80 bg-card/60">
        {sorted.map((track) => (
          <button
            key={track.id}
            className={cn(
              'flex w-full items-center gap-3 px-4 transition hover:bg-foreground/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent',
              dense ? 'py-3' : 'py-4',
            )}
            onClick={() => play(track, items)}
          >
            <div className="relative h-12 w-12 overflow-hidden rounded-lg border border-border/70 bg-foreground/5">
              <img
                src={track.coverUrl}
                alt={track.title}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="min-w-0 flex-1 text-left">
              <p className="truncate text-sm text-foreground/70">{track.artist}</p>
              <div className="flex items-center gap-2">
                <span className="truncate text-base font-semibold text-foreground">{track.title}</span>
                {track.type === 'podcast' ? <Badge tone="outline">Podcast</Badge> : null}
              </div>
              {resumeTimes[track.id] ? (
                <p className="text-xs text-accent">Resume at {formatDuration(resumeTimes[track.id])}</p>
              ) : null}
            </div>
            <div className="hidden items-center gap-2 text-sm text-foreground/60 sm:flex">
              {track.type === 'podcast' ? <Podcast size={16} /> : <Music size={16} />}
              <span className="tabular-nums">{formatDuration(track.duration)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" aria-label="play">
                <Play size={16} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="toggle like"
                onClick={(e) => {
                  e.stopPropagation()
                  toggleLike(track.id)
                }}
              >
                <Heart
                  size={16}
                  className={cn(
                    liked.has(track.id) ? 'fill-accent text-accent' : 'text-foreground/50',
                  )}
                />
              </Button>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
