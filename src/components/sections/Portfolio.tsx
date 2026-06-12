import { GlowCard } from '../ui/GlowCard'
import { SectionReveal } from '../ui/SectionReveal'
import { Badge } from '../ui/Badge'
import { PORTFOLIO_ITEMS } from '../../lib/constants'
const CARD_STYLE: Record<string, { gradient: string; glow: 'green' | 'blue' | 'gold' }> = {
  granjaflow:  { glow: 'green', gradient: 'linear-gradient(135deg, rgba(0,156,59,0.22) 0%, rgba(0,156,59,0.05) 100%)' },
  churchops:   { glow: 'blue',  gradient: 'linear-gradient(135deg, rgba(0,39,118,0.28) 0%, rgba(0,39,118,0.06) 100%)' },
  orcamento:   { glow: 'gold',  gradient: 'linear-gradient(135deg, rgba(255,223,0,0.16) 0%, rgba(255,223,0,0.03) 100%)' },
  empresarial: { glow: 'green', gradient: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)' },
  landing:     { glow: 'green', gradient: 'linear-gradient(135deg, rgba(0,156,59,0.12) 0%, rgba(0,156,59,0.02) 100%)' },
}

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative py-24 md:py-32 overflow-hidden border-t border-white/[0.04]"
      aria-labelledby="portfolio-heading"
    >
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none rounded-full"
        style={{
          top: '0%', left: '-5%',
          width: 'min(55vw, 560px)', height: 'min(55vw, 560px)',
          background: 'radial-gradient(circle, rgba(0,39,118,0.12) 0%, transparent 65%)',
          filter: 'blur(65px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <SectionReveal>
          <div className="max-w-2xl mb-16">
            <p className="text-[0.68rem] text-ffr-green/70 uppercase tracking-[0.28em] mb-4">
              Portfólio
            </p>
            <h2
              id="portfolio-heading"
              className="font-bold leading-tight tracking-tight mb-4 text-ffr-white"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}
            >
              O que construímos faz diferença real
            </h2>
            <p className="text-white/50 text-base md:text-lg leading-relaxed">
              Projetos que demonstram nossa capacidade técnica e visão estratégica.{' '}
              <span className="text-white/75">Cada entrega resolve um problema real de negócio.</span>
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {PORTFOLIO_ITEMS.map((item, i) => {
            const style = CARD_STYLE[item.id] ?? CARD_STYLE.landing
            return (
              <SectionReveal key={item.id} delay={i * 70}>
                <GlowCard
                  glow={style.glow}
                  className="overflow-hidden flex flex-col h-full"
                >
                  {/* Visual header */}
                  <div
                    className="h-28 relative shrink-0 overflow-hidden"
                    style={{ background: style.gradient }}
                  >
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: 'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                      }}
                    />
                    {item.badge && (
                      <div className="absolute top-3 right-3">
                        <Badge variant="demo" className="text-[0.62rem]">
                          Demonstrativo
                        </Badge>
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-5 flex flex-col flex-1 gap-3">
                    <h3 className="text-sm font-semibold text-ffr-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/52 leading-relaxed flex-1">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.tags.map(tag => (
                        <Badge key={tag} variant="tag" className="text-[0.62rem]">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </SectionReveal>
            )
          })}
        </div>

        <SectionReveal delay={380}>
          <p className="mt-14 text-center text-xs text-white/30">
            Projetos demonstrativos representam nossa capacidade técnica.{' '}
            <a
              href="#contato"
              className="text-ffr-green/60 hover:text-ffr-green transition-colors duration-200 underline underline-offset-2"
            >
              Entre em contato para ver cases reais.
            </a>
          </p>
        </SectionReveal>

      </div>
    </section>
  )
}
