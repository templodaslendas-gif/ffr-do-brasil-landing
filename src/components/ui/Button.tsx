import type { ReactNode, MouseEventHandler } from 'react'
import { cn } from '../../lib/utils'

type Variant = 'primary' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps {
  variant?: Variant
  size?: Size
  href?: string
  target?: string
  rel?: string
  onClick?: MouseEventHandler<HTMLButtonElement>
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  className?: string
  children?: ReactNode
  'aria-label'?: string
}

const variants: Record<Variant, string> = {
  primary:
    'bg-ffr-green text-white font-semibold hover:bg-green-400 ' +
    'shadow-[0_0_20px_rgba(0,156,59,0.28)] hover:shadow-[0_0_44px_rgba(0,156,59,0.55)] ' +
    'active:scale-[0.97]',
  outline:
    'border border-ffr-green text-ffr-green hover:bg-ffr-green/10 ' +
    'hover:shadow-[0_0_22px_rgba(0,156,59,0.12)] active:scale-[0.97]',
  ghost:
    'text-white/60 hover:text-white hover:bg-white/5 active:scale-[0.97]',
}

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm gap-1.5 rounded-lg',
  md: 'px-6 py-2.5 text-sm gap-2 rounded-lg',
  lg: 'px-8 py-3.5 text-base gap-2.5 rounded-xl',
}

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  target,
  rel,
  className,
  children,
  ...props
}: ButtonProps) {
  const base = cn(
    'inline-flex items-center justify-center font-medium transition-all duration-200',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ffr-green focus-visible:ring-offset-2 focus-visible:ring-offset-ffr-black',
    'cursor-pointer select-none whitespace-nowrap',
    variants[variant],
    sizes[size],
    className,
  )

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={base}
        aria-label={props['aria-label']}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type={props.type ?? 'button'}
      disabled={props.disabled}
      onClick={props.onClick}
      className={base}
      aria-label={props['aria-label']}
    >
      {children}
    </button>
  )
}
