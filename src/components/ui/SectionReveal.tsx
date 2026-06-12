import type { ReactNode, CSSProperties } from 'react'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../lib/utils'

interface SectionRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  threshold?: number
}

export function SectionReveal({
  children,
  className,
  delay,
  threshold = 0.12,
}: SectionRevealProps) {
  const reducedMotion = useReducedMotion()
  const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({ threshold })

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  const style: CSSProperties = isVisible && delay != null
    ? { animationDelay: `${delay}ms` }
    : {}

  return (
    <div
      ref={ref}
      className={cn(isVisible ? 'anim-fade-up' : 'opacity-0', className)}
      style={style}
    >
      {children}
    </div>
  )
}
