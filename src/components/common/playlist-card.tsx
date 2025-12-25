import { Play, Shuffle } from 'lucide-react'
import { playlists, tracks } from '../../data/library'
import { Track } from '../../types'
import { Button } from '../ui/button'
import { usePlayer } from '../../state/player-context'

interface PlaylistGridProps {
  data?: typeof playlists
}

export function PlaylistGrid({ data = playlists }: PlaylistGridProps) {
  const { play } = usePlayer()

  const startPlaylist = (trackIds: string[], shuffle = false) => {
    const collection = trackIds
      .map((id) => tracks.find((t) => t.id === id))
      .filter(Boolean) as Track[]

    const queue = shuffle ? [...collection].sort(() => 0.5 - Math.random()) : collection
    if (queue.length) {
      play(queue[0], queue)
    }
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {data.map((playlist) => (
        <div key={playlist.id} className="glass-panel rounded-xl border border-border/60 p-4">
          <div className="relative mb-3 h-40 overflow-hidden rounded-lg border border-border/70">
            <img
              src={playlist.coverUrl}
              alt={playlist.name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <p className="text-xs uppercase tracking-wide text-foreground/50">Playlist</p>
          <h4 className="text-lg font-semibold text-foreground">{playlist.name}</h4>
          <p className="text-sm text-foreground/70">{playlist.description}</p>
          <div className="mt-3 flex gap-2">
            <Button size="sm" onClick={() => startPlaylist(playlist.trackIds)}>
              <Play size={16} /> Play
            </Button>
            <Button variant="ghost" size="sm" onClick={() => startPlaylist(playlist.trackIds, true)}>
              <Shuffle size={16} /> Shuffle
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
