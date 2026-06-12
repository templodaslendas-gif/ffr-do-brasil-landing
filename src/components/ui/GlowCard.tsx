import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

type GlowColor = 'green' | 'blue' | 'gold'

interface GlowCardProps {
  children: ReactNode
  className?: string
  glow?: GlowColor
  hover?: boolean
}

const glowShadow: Record<GlowColor, string> = {
  green: 'hover:shadow-[0_0_40px_rgba(0,156,59,0.12)] hover:border-ffr-green/25',
  blue:  'hover:shadow-[0_0_40px_rgba(0,39,118,0.2)]  hover:border-ffr-blue/30',
  gold:  'hover:shadow-[0_0_40px_rgba(255,223,0,0.1)]  hover:border-ffr-gold/25',
}

export function GlowCard({
  children,
  className,
  glow = 'green',
  hover = true,
}: GlowCardProps) {
  return (
    <div
      className={cn(
        'relative rounded-xl border border-white/8 bg-white/[0.03]',
        'transition-all duration-300',
        hover && glowShadow[glow],
        className,
      )}
    >
      {children}
    </div>
  )
}
