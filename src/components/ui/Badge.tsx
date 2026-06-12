import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

type Variant = 'default' | 'demo' | 'tag' | 'blue'

interface BadgeProps {
  children: ReactNode
  variant?: Variant
  className?: string
}

const variants: Record<Variant, string> = {
  default: 'bg-white/8 text-white/60 border border-white/10',
  demo:    'bg-ffr-gold/10 text-ffr-gold border border-ffr-gold/25',
  tag:     'bg-ffr-green/10 text-ffr-green border border-ffr-green/25',
  blue:    'bg-ffr-blue/20 text-blue-400 border border-ffr-blue/30',
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium tracking-wide',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
