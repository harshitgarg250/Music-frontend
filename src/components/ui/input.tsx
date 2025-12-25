import { forwardRef } from 'react'
import { cn } from '../../lib/utils'

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = forwardRef<HTMLInputElement, InputProps>(({ className, type = 'text', ...props }, ref) => {
  return (
    <input
      type={type}
      ref={ref}
      className={cn(
        'h-11 w-full rounded-md border border-border/70 bg-card/70 px-3 text-sm text-foreground placeholder:text-foreground/50 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/60',
        className,
      )}
      {...props}
    />
  )
})

Input.displayName = 'Input'

export { Input }
