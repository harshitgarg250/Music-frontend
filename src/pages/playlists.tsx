import { PlaylistGrid } from '../components/common/playlist-card'
import { playlists, tracks } from '../data/library'
import { TrackList } from '../components/common/track-list'

export function PlaylistsPage() {
  const allPlaylistTracks = playlists
    .flatMap((p) => p.trackIds)
    .map((id) => tracks.find((t) => t.id === id))
    .filter(Boolean)

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-wide text-foreground/50">Library</p>
        <h1 className="text-2xl font-semibold text-foreground">Playlists</h1>
      </div>
      <PlaylistGrid data={playlists} />
      <TrackList title="In rotation" items={allPlaylistTracks as any} dense />
    </div>
  )
}
