import {
  Globe,
  Target,
  Layers,
  Zap,
  BarChart3,
  Bot,
  type LucideIcon,
} from 'lucide-react'
import { GlowCard } from '../ui/GlowCard'
import { SectionReveal } from '../ui/SectionReveal'
import { Button } from '../ui/Button'
import { SOLUTIONS, WHATSAPP_URL } from '../../lib/constants'

const ICON_MAP: Record<string, LucideIcon> = {
  Globe,
  Target,
  Layers,
  Zap,
  BarChart3,
  Bot,
}

export function Solucoes() {
  return (
    <section
      id="solucoes"
      className="relative py-24 md:py-32 overflow-hidden border-t border-white/[0.04]"
      aria-labelledby="solucoes-heading"
    >
      {/* Green atmosphere — alívio, solução */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none rounded-full"
        style={{
          bottom: '-10%', left: '-6%',
          width: 'min(65vw, 680px)', height: 'min(65vw, 680px)',
          background: 'radial-gradient(circle, rgba(0,156,59,0.12) 0%, transparent 62%)',
          filter: 'blur(60px)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute pointer-events-none rounded-full"
        style={{
          top: '-5%', right: '10%',
          width: 'min(40vw, 420px)', height: 'min(40vw, 420px)',
          background: 'radial-gradient(circle, rgba(0,39,118,0.10) 0%, transparent 65%)',
          filter: 'blur(55px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading — centralizado */}
        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-[0.68rem] text-ffr-green/70 uppercase tracking-[0.28em] mb-4">
              As Soluções
            </p>
            <h2
              id="solucoes-heading"
              className="font-bold leading-tight tracking-tight mb-4 text-ffr-white"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}
            >
              Transformamos cada dor em resultado
            </h2>
            <p className="text-white/50 text-base md:text-lg leading-relaxed">
              Da presença digital ao sistema sob medida —{' '}
              <span className="text-white/75">
                tecnologia integrada para empresas que crescem com consistência.
              </span>
            </p>
          </div>
        </SectionReveal>

        {/* Solution cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {SOLUTIONS.map((solution, i) => {
            const Icon = ICON_MAP[solution.icon] ?? Globe
            return (
              <SectionReveal key={solution.id} delay={i * 65}>
                <GlowCard glow="green" className="p-6 h-full flex flex-col gap-4 overflow-hidden">
                  {/* Green accent strip */}
                  <div
                    className="absolute top-0 left-0 right-0 h-px"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent, rgba(0,212,81,0.35), transparent)',
                    }}
                  />
                  <div className="w-10 h-10 rounded-lg bg-ffr-green/[0.10] border border-ffr-green/[0.18] flex items-center justify-center shrink-0">
                    <Icon size={17} className="text-green-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-ffr-white mb-2 leading-snug">
                      {solution.title}
                    </h3>
                    <p className="text-sm text-white/52 leading-relaxed">
                      {solution.description}
                    </p>
                  </div>
                </GlowCard>
              </SectionReveal>
            )
          })}
        </div>

        {/* CTA */}
        <SectionReveal delay={420}>
          <div className="mt-14 flex flex-col items-center gap-3">
            <Button
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="lg"
              aria-label="Falar sobre meu projeto no WhatsApp"
            >
              Quero falar sobre o meu projeto
            </Button>
            <p className="text-xs text-white/28">
              Atendimento via WhatsApp · Sem compromisso
            </p>
          </div>
        </SectionReveal>

      </div>
    </section>
  )
}
