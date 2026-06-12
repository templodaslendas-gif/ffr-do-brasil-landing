import { useState, useEffect } from 'react'
import { Menu, X, MessageCircle } from 'lucide-react'
import { NAV_LINKS, WHATSAPP_URL } from '../../lib/constants'
import { Button } from '../ui/Button'
import { cn } from '../../lib/utils'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const handleNavClick = () => setMobileOpen(false)

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-ffr-black/90 backdrop-blur-md border-b border-white/5'
          : 'bg-transparent',
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16 md:h-20">

        {/* Logo */}
        <a href="#" className="flex flex-col leading-none group" aria-label="FFR do Brasil Technology">
          <span
            className="text-[1.6rem] font-bold tracking-tight text-ffr-green transition-all duration-300 group-hover:text-green-400"
            style={{ textShadow: '0 0 18px rgba(0,156,59,0.45)' }}
          >
            FFR
          </span>
          <span className="text-[0.6rem] text-white/35 tracking-[0.22em] uppercase -mt-0.5">
            do Brasil Technology
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/50 hover:text-white transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-ffr-green transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile toggle */}
        <div className="flex items-center gap-3">
          <Button
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="sm"
            className="hidden md:inline-flex"
            aria-label="Falar no WhatsApp"
          >
            <MessageCircle size={15} />
            WhatsApp
          </Button>

          <button
            type="button"
            className="md:hidden flex items-center justify-center w-10 h-10 text-white/70 hover:text-white transition-colors"
            onClick={() => setMobileOpen(prev => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          'md:hidden fixed inset-0 top-16 z-40 transition-all duration-300',
          'bg-ffr-black/96 backdrop-blur-xl',
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none',
        )}
        aria-hidden={!mobileOpen}
      >
        <nav
          className="flex flex-col px-6 pt-8 pb-10 gap-2"
          aria-label="Navegação mobile"
        >
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className={cn(
                'text-2xl font-semibold text-white/70 hover:text-white py-3',
                'border-b border-white/5 transition-colors duration-200',
                'translate-y-0',
              )}
              style={{
                transitionDelay: mobileOpen ? `${i * 40}ms` : '0ms',
              }}
            >
              {link.label}
            </a>
          ))}

          <Button
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="lg"
            className="mt-8 w-full justify-center"
            aria-label="Falar no WhatsApp"
          >
            <MessageCircle size={18} />
            Falar no WhatsApp
          </Button>
        </nav>
      </div>
    </header>
  )
}
