import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { TrackList } from '../components/common/track-list'
import { tracks } from '../data/library'

export function SearchPage() {
  const [params] = useSearchParams()
  const q = params.get('q')?.toLowerCase() ?? ''

  const results = useMemo(() => {
    if (!q) return tracks
    return tracks.filter((track) =>
      [track.title, track.artist, track.category, track.description, track.showTitle]
        .filter(Boolean)
        .some((field) => field?.toLowerCase().includes(q)),
    )
  }, [q])

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs uppercase tracking-wide text-foreground/50">Search</p>
        <h1 className="text-2xl font-semibold text-foreground">Results {q ? `for “${q}”` : ''}</h1>
        <p className="text-sm text-foreground/60">{results.length} items</p>
      </div>
      <TrackList items={results} />
    </div>
  )
}
