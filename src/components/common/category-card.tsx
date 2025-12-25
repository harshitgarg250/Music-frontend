import { ChevronRight } from 'lucide-react'
import { categories } from '../../data/library'
import { Button } from '../ui/button'

interface CategoryGridProps {
  onSelect?: (categoryId: string) => void
}

export function CategoryGrid({ onSelect }: CategoryGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((cat) => (
        <div
          key={cat.id}
          className="glass-panel relative overflow-hidden rounded-xl border border-border/60 p-4 transition hover:-translate-y-0.5 hover:border-accent/60"
        >
          <div className="absolute inset-0 bg-aurora opacity-70" aria-hidden />
          <div className="relative space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-foreground/60">{cat.id}</p>
            <p className="text-lg font-semibold text-foreground">{cat.title}</p>
            <p className="text-sm text-foreground/70">{cat.blurb}</p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-2"
              onClick={() => onSelect?.(cat.id)}
            >
              Explore <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
