import { useState } from 'react'
import { CategoryGrid } from '../components/common/category-card'
import { TrackList } from '../components/common/track-list'
import { categories, tracks } from '../data/library'
import { Category } from '../types'
import { Badge } from '../components/ui/badge'

export function BrowsePage() {
  const [selected, setSelected] = useState<Category | null>(null)
  const filtered = selected ? tracks.filter((t) => t.category === selected) : tracks

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-foreground/50">Library</p>
          <h1 className="text-2xl font-semibold text-foreground">Browse</h1>
        </div>
        {selected ? (
          <Badge tone="outline">{selected}</Badge>
        ) : (
          <p className="text-sm text-foreground/60">All categories</p>
        )}
      </div>

      <CategoryGrid onSelect={(id) => setSelected(id as Category)} />
      <TrackList title={selected ? `${selected} picks` : 'Everything'} items={filtered} />
      <div className="flex flex-wrap gap-2 text-xs text-foreground/60">
        {categories.map((c) => (
          <button
            key={c.id}
            className="chip"
            onClick={() => setSelected((prev) => (prev === c.id ? null : (c.id as Category)))}
          >
            {c.title}
          </button>
        ))}
      </div>
    </div>
  )
}
