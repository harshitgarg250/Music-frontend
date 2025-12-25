import { cn } from '../../lib/utils'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  clickable?: boolean
}

export function Card({ className, clickable = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'glass-panel rounded-lg p-4',
        clickable && 'transition hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-soft',
        className,
      )}
      {...props}
    />
  )
}
