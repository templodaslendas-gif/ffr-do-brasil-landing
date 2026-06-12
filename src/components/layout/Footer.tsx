import { MessageCircle, ArrowUpRight } from 'lucide-react'
import { COMPANY, NAV_LINKS, WHATSAPP_URL } from '../../lib/constants'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-ffr-black">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col leading-none">
              <span
                className="text-2xl font-bold text-ffr-green"
                style={{ textShadow: '0 0 16px rgba(0,156,59,0.4)' }}
              >
                FFR
              </span>
              <span className="text-[0.6rem] text-white/30 tracking-[0.22em] uppercase mt-0.5">
                do Brasil Technology
              </span>
            </div>
            <p className="text-sm text-white/45 leading-relaxed max-w-[260px]">
              {COMPANY.slogan}
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-ffr-green hover:text-green-400 transition-colors duration-200 w-fit"
              aria-label="Falar no WhatsApp"
            >
              <MessageCircle size={15} />
              +55 45 99931-7831
            </a>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <p className="text-xs text-white/30 uppercase tracking-[0.15em] font-medium">
              Navegação
            </p>
            <nav className="flex flex-col gap-3" aria-label="Links do rodapé">
              {NAV_LINKS.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/50 hover:text-white transition-colors duration-200 w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* CTA */}
          <div className="flex flex-col gap-4">
            <p className="text-xs text-white/30 uppercase tracking-[0.15em] font-medium">
              Pronto para crescer?
            </p>
            <p className="text-sm text-white/45 leading-relaxed">
              Conte-nos sobre seu projeto. Respondemos em até 24 horas.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ffr-green hover:text-green-400 transition-colors duration-200 w-fit group"
              aria-label="Iniciar projeto no WhatsApp"
            >
              Iniciar meu projeto
              <ArrowUpRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            © {CURRENT_YEAR} FFR do Brasil Technology. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="/politica-de-privacidade"
              className="text-xs text-white/25 hover:text-white/50 transition-colors duration-200"
            >
              Política de Privacidade
            </a>
            <span className="text-white/[0.08] text-xs select-none" aria-hidden="true">·</span>
            <span className="text-xs text-white/20">Tecnologia brasileira de alto nível.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
