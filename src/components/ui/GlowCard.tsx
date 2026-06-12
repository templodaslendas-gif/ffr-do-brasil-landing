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
  green: 'hover:border-ffr-green/30 hover:bg-white/[0.055] hover:shadow-[0_8px_40px_rgba(0,0,0,0.35),0_0_60px_rgba(0,156,59,0.15),inset_0_1px_0_rgba(255,255,255,0.06)]',
  blue:  'hover:border-ffr-blue/35  hover:bg-white/[0.055] hover:shadow-[0_8px_40px_rgba(0,0,0,0.35),0_0_60px_rgba(0,39,118,0.18),inset_0_1px_0_rgba(255,255,255,0.06)]',
  gold:  'hover:border-ffr-gold/28  hover:bg-white/[0.055] hover:shadow-[0_8px_40px_rgba(0,0,0,0.35),0_0_60px_rgba(255,223,0,0.10),inset_0_1px_0_rgba(255,255,255,0.06)]',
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
        'relative rounded-xl border border-white/[0.09] bg-white/[0.038]',
        'shadow-[0_2px_20px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.04)]',
        'transition-all duration-300',
        hover && glowShadow[glow],
        className,
      )}
    >
      {children}
    </div>
  )
}
