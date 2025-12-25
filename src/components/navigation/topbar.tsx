import { Search, Bell, Sparkles } from 'lucide-react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { cn } from '../../lib/utils'

interface TopbarProps {
  className?: string
}

export function Topbar({ className }: TopbarProps) {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    navigate(`/search?q=${encodeURIComponent(query)}`)
  }

  return (
    <header className={cn('flex items-center gap-3 rounded-2xl bg-card/70 p-4 backdrop-blur', className)}>
      <form onSubmit={handleSubmit} className="flex flex-1 items-center gap-2">
        <div className="relative flex-1">
          <Search size={16} className="pointer-events-none absolute left-3 top-3 text-foreground/50" />
          <Input
            name="q"
            value={query}
            onChange={(e) => setParams({ q: e.target.value })}
            placeholder="Search tracks, artists, or podcasts"
            className="h-11 pl-9"
          />
        </div>
        <Button type="submit" variant="subtle" size="sm">
          <Sparkles size={16} /> Search
        </Button>
      </form>
      <Button variant="ghost" size="icon" aria-label="notifications">
        <Bell size={18} />
      </Button>
    </header>
  )
}
