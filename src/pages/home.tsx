import { Flame, Headphones, Sparkle, Wand } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { CategoryGrid } from '../components/common/category-card'
import { TrackList } from '../components/common/track-list'
import { PlaylistGrid } from '../components/common/playlist-card'
import { playlists, tracks } from '../data/library'
import { usePlayer } from '../state/player-context'

export function HomePage() {
  const { play } = usePlayer()
  const trending = tracks.slice(0, 4)

  return (
    <div className="space-y-8">
      <section className="glass-panel relative overflow-hidden rounded-2xl border border-border/70 p-8">
        <div className="absolute inset-0 bg-aurora opacity-70" aria-hidden />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-4">
            <Badge>Fresh</Badge>
            <h1 className="text-3xl font-semibold leading-tight text-foreground">
              A lighter way to stream music and podcasts
            </h1>
            <p className="max-w-xl text-base text-foreground/75">
              Discover focused playlists, resume podcasts where you left off, and keep your queue
              lean. Built for quick discovery and reliable playback.
            </p>
            <div className="flex gap-3">
              <Button size="lg" onClick={() => play(trending[0], trending)}>
                <Headphones size={18} /> Start listening
              </Button>
              <Button variant="ghost" size="lg">
                <Sparkle size={18} /> Explore library
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 text-sm text-foreground/70">
              <span className="chip"><Flame size={14} /> Trending now</span>
              <span className="chip"><Wand size={14} /> Human curated</span>
              <span className="chip"><Headphones size={14} /> Low-latency player</span>
            </div>
          </div>
          <div className="glass-panel relative h-64 w-full max-w-sm overflow-hidden rounded-2xl border border-border/60 p-4">
            <div className="absolute inset-0 bg-aurora opacity-60" aria-hidden />
            <div className="relative flex h-full flex-col justify-between text-sm text-foreground/80">
              <div>
                <p className="text-xs uppercase tracking-wide">Now Previewing</p>
                <p className="mt-2 text-lg font-semibold">{trending[0].title}</p>
                <p className="text-foreground/60">{trending[0].artist}</p>
              </div>
              <div className="space-y-2">
                {trending.map((track) => (
                  <button
                    key={track.id}
                    className="flex w-full items-center justify-between rounded-lg border border-border/60 bg-card/50 px-3 py-2 text-left transition hover:border-accent"
                    onClick={() => play(track, trending)}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-foreground">{track.title}</p>
                      <p className="truncate text-xs text-foreground/60">{track.artist}</p>
                    </div>
                    <Badge tone="outline">{track.category}</Badge>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="section-title">Playlists</h2>
          <Button variant="ghost" size="sm">View all</Button>
        </div>
        <PlaylistGrid data={playlists} />
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="section-title">Browse by category</h2>
        </div>
        <CategoryGrid />
      </section>

      <section>
        <TrackList title="All tracks & podcasts" items={tracks} />
      </section>
    </div>
  )
}
