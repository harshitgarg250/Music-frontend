import { FormEvent, useMemo, useState } from 'react'
import { categories, tracks as seedTracks } from '../data/library'
import { Category, Track } from '../types'
import { Input } from '../components/ui/input'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { formatDuration } from '../lib/utils'
import { Trash2, PencilLine } from 'lucide-react'

interface DraftTrack extends Omit<Track, 'id'> {
  id?: string
}

const emptyDraft: DraftTrack = {
  title: '',
  artist: '',
  category: 'Focus',
  coverUrl: '',
  audioUrl: '',
  duration: 180,
  type: 'music',
  description: '',
}

export function AdminPage() {
  const [items, setItems] = useState<Track[]>(seedTracks)
  const [draft, setDraft] = useState<DraftTrack>(emptyDraft)
  const [editingId, setEditingId] = useState<string | null>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const payload: Track = {
      ...(editingId ? { id: editingId } : { id: crypto.randomUUID() }),
      ...draft,
    }

    setItems((prev) => {
      if (editingId) {
        return prev.map((item) => (item.id === editingId ? payload : item))
      }
      return [payload, ...prev]
    })
    setDraft(emptyDraft)
    setEditingId(null)
  }

  const handleEdit = (track: Track) => {
    setEditingId(track.id)
    setDraft(track)
  }

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((t) => t.id !== id))
    if (editingId === id) {
      setDraft(emptyDraft)
      setEditingId(null)
    }
  }

  const totalDuration = useMemo(
    () => items.reduce((acc, item) => acc + (item.duration || 0), 0),
    [items],
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <p className="text-xs uppercase tracking-wide text-foreground/50">Admin</p>
        <h1 className="text-2xl font-semibold text-foreground">Upload & manage content</h1>
        <p className="text-sm text-foreground/60">
          Upload audio, add metadata, and manage tracks or podcast episodes. This console is fully
          client-side for demo purposes.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid gap-3 rounded-xl border border-border/70 bg-card/70 p-4 sm:grid-cols-2"
      >
        <Input
          required
          placeholder="Title"
          value={draft.title}
          onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
        />
        <Input
          required
          placeholder="Artist / Host"
          value={draft.artist}
          onChange={(e) => setDraft((p) => ({ ...p, artist: e.target.value }))}
        />
        <Input
          placeholder="Show title (podcasts)"
          value={draft.showTitle ?? ''}
          onChange={(e) => setDraft((p) => ({ ...p, showTitle: e.target.value }))}
        />
        <Input
          type="number"
          min={30}
          max={7200}
          placeholder="Duration (seconds)"
          value={draft.duration}
          onChange={(e) => setDraft((p) => ({ ...p, duration: Number(e.target.value) }))}
        />
        <select
          className="h-11 rounded-md border border-border/70 bg-card/70 px-3 text-sm text-foreground"
          value={draft.category}
          onChange={(e) => setDraft((p) => ({ ...p, category: e.target.value as Category }))}
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.title}
            </option>
          ))}
        </select>
        <select
          className="h-11 rounded-md border border-border/70 bg-card/70 px-3 text-sm text-foreground"
          value={draft.type}
          onChange={(e) => setDraft((p) => ({ ...p, type: e.target.value as Track['type'] }))}
        >
          <option value="music">Music</option>
          <option value="podcast">Podcast</option>
        </select>
        <Input
          placeholder="Cover image URL"
          value={draft.coverUrl}
          onChange={(e) => setDraft((p) => ({ ...p, coverUrl: e.target.value }))}
        />
        <Input
          placeholder="Audio URL"
          required
          value={draft.audioUrl}
          onChange={(e) => setDraft((p) => ({ ...p, audioUrl: e.target.value }))}
        />
        <div className="sm:col-span-2">
          <Input
            placeholder="Description"
            value={draft.description ?? ''}
            onChange={(e) => setDraft((p) => ({ ...p, description: e.target.value }))}
          />
        </div>
        <div className="sm:col-span-2 flex justify-end gap-3">
          {editingId ? (
            <Button type="button" variant="ghost" onClick={() => setDraft(emptyDraft)}>
              Cancel edit
            </Button>
          ) : null}
          <Button type="submit">{editingId ? 'Update' : 'Upload'}</Button>
        </div>
      </form>

      <div className="rounded-xl border border-border/70 bg-card/60">
        <div className="flex items-center justify-between border-b border-border/60 px-4 py-3 text-sm text-foreground/70">
          <span>{items.length} items</span>
          <span>Total runtime: {formatDuration(totalDuration)}</span>
        </div>
        <div className="divide-y divide-border/60">
          {items.map((item) => (
            <div key={item.id} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">{item.title}</p>
                <p className="truncate text-xs text-foreground/60">{item.artist}</p>
                <div className="mt-1 flex flex-wrap gap-2 text-xs text-foreground/60">
                  <Badge tone="outline">{item.category}</Badge>
                  <Badge tone="outline">{item.type}</Badge>
                  {item.showTitle ? <Badge tone="outline">{item.showTitle}</Badge> : null}
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground/60">
                <span className="tabular-nums">{formatDuration(item.duration)}</span>
                <Button variant="ghost" size="icon" onClick={() => handleEdit(item)} aria-label="edit item">
                  <PencilLine size={16} />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)} aria-label="delete item">
                  <Trash2 size={16} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
