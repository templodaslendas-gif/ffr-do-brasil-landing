import {
  Brain,
  MapPin,
  CalendarCheck,
  Cpu,
  GitBranch,
  Shield,
} from 'lucide-react'
import { GlowCard } from '../ui/GlowCard'
import { SectionReveal } from '../ui/SectionReveal'

const DIFERENCIAIS = [
  {
    icon: Brain,
    title: 'Visão Estratégica',
    description:
      'Entregamos resultado, não apenas produto. Cada decisão tem um propósito de negócio real por trás.',
  },
  {
    icon: MapPin,
    title: 'Brasil de Verdade',
    description:
      'Entendemos a realidade do mercado brasileiro: pagamento, nota fiscal, integrações e particularidades locais.',
  },
  {
    icon: CalendarCheck,
    title: 'Prazo Cumprido',
    description:
      'Cronograma claro desde o primeiro dia. Datas combinadas são datas cumpridas, sem enrolação.',
  },
  {
    icon: Cpu,
    title: 'Stack Moderna',
    description:
      'React, TypeScript, Node.js e n8n. Nada defasado, nada genérico. Tecnologia que aguenta crescimento.',
  },
  {
    icon: GitBranch,
    title: 'Código que Escala',
    description:
      'Projetos construídos para evoluir. Você cresce sem precisar refazer do zero ou trocar de fornecedor.',
  },
  {
    icon: Shield,
    title: 'Suporte Real',
    description:
      'Não sumimos após o lançamento. Acompanhamos, evoluímos e melhoramos o projeto junto com você.',
  },
] as const

export function Diferenciais() {
  return (
    <section
      id="diferenciais"
      className="relative py-24 md:py-32 overflow-hidden border-t border-white/[0.04]"
      aria-labelledby="diferenciais-heading"
    >
      {/* Gold atmosphere — premium */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none rounded-full"
        style={{
          top: '-5%', right: '-5%',
          width: 'min(60vw, 620px)', height: 'min(60vw, 620px)',
          background: 'radial-gradient(circle, rgba(255,223,0,0.07) 0%, transparent 60%)',
          filter: 'blur(70px)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute pointer-events-none rounded-full"
        style={{
          bottom: '-8%', left: '-6%',
          width: 'min(50vw, 520px)', height: 'min(50vw, 520px)',
          background: 'radial-gradient(circle, rgba(0,156,59,0.10) 0%, transparent 65%)',
          filter: 'blur(65px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading — centralizado */}
        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-[0.68rem] text-ffr-green/70 uppercase tracking-[0.28em] mb-4">
              Diferenciais
            </p>
            <h2
              id="diferenciais-heading"
              className="font-bold leading-tight tracking-tight mb-4 text-ffr-white"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}
            >
              Por que escolher a FFR
            </h2>
            <p className="text-white/50 text-base md:text-lg leading-relaxed">
              Não somos mais uma agência de sites.{' '}
              <span className="text-white/75">
                Somos parceiros tecnológicos comprometidos com o seu crescimento.
              </span>
            </p>
          </div>
        </SectionReveal>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {DIFERENCIAIS.map((item, i) => {
            const Icon = item.icon
            return (
              <SectionReveal key={item.title} delay={i * 65}>
                <GlowCard glow="gold" className="p-6 h-full flex flex-col gap-4 overflow-hidden">
                  {/* Gold accent strip */}
                  <div
                    className="absolute top-0 left-0 right-0 h-px"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent, rgba(255,223,0,0.28), transparent)',
                    }}
                  />
                  <div className="w-10 h-10 rounded-lg bg-ffr-gold/[0.07] border border-ffr-gold/[0.14] flex items-center justify-center shrink-0">
                    <Icon size={17} className="text-ffr-gold" style={{ opacity: 0.82 }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-ffr-white mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/52 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </GlowCard>
              </SectionReveal>
            )
          })}
        </div>

      </div>
    </section>
  )
}
