import { cn } from '../../lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'default' | 'outline'
}

export function Badge({ className, tone = 'default', ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide',
        tone === 'default'
          ? 'border-accent/40 bg-accent/20 text-accent'
          : 'border-border text-foreground/70',
        className,
      )}
      {...props}
    />
  )
}
