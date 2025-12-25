import { TrackList } from '../components/common/track-list'
import { tracks } from '../data/library'
import { usePlayer } from '../state/player-context'

export function FavoritesPage() {
  const { liked } = usePlayer()
  const likedTracks = tracks.filter((t) => liked.has(t.id))

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs uppercase tracking-wide text-foreground/50">Library</p>
        <h1 className="text-2xl font-semibold text-foreground">Favorites</h1>
        <p className="text-sm text-foreground/60">Tracks you have liked for quick access.</p>
      </div>
      {likedTracks.length ? (
        <TrackList items={likedTracks} />
      ) : (
        <div className="glass-panel rounded-xl p-4 text-sm text-foreground/70">
          You have not liked anything yet. Tap the heart on a track to pin it here.
        </div>
      )}
    </div>
  )
}
