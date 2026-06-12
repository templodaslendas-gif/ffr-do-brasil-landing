import { EyeOff, Clock, Unlink, TrendingDown } from 'lucide-react'
import { GlowCard } from '../ui/GlowCard'
import { SectionReveal } from '../ui/SectionReveal'

const PROBLEMS = [
  {
    icon: EyeOff,
    title: 'Empresa Invisível',
    description:
      'Seu concorrente aparece no Google e nas redes. Você não. Clientes em potencial vão embora sem te conhecer.',
  },
  {
    icon: Clock,
    title: 'Processos Manuais',
    description:
      'Planilhas, WhatsApp e e-mails empilhados. Horas do dia consumidas em tarefas que poderiam ser automáticas.',
  },
  {
    icon: Unlink,
    title: 'Sistemas Desconectados',
    description:
      'Cada ferramenta trabalha sozinha. Dados fragmentados, retrabalho constante e nenhuma visão do todo.',
  },
  {
    icon: TrendingDown,
    title: 'Crescimento Travado',
    description:
      'Quer escalar, mas a estrutura atual não aguenta. Crescer significa contratar mais, gastar mais, complicar mais.',
  },
] as const

export function Problema() {
  return (
    <section
      id="problema"
      className="relative py-24 md:py-32 overflow-hidden border-t border-white/[0.04]"
      aria-labelledby="problema-heading"
    >
      {/* Blue atmosphere — tensão sutil */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none rounded-full"
        style={{
          top: '5%', right: '-8%',
          width: 'min(55vw, 580px)', height: 'min(55vw, 580px)',
          background: 'radial-gradient(circle, rgba(0,39,118,0.14) 0%, transparent 65%)',
          filter: 'blur(65px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}
        <SectionReveal>
          <div className="max-w-2xl mb-16">
            <p className="text-[0.68rem] text-ffr-green/70 uppercase tracking-[0.28em] mb-4">
              O Problema
            </p>
            <h2
              id="problema-heading"
              className="font-bold leading-tight tracking-tight mb-4 text-ffr-white"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}
            >
              Reconhece algum desses cenários?
            </h2>
            <p className="text-white/50 text-base md:text-lg leading-relaxed">
              A maioria das empresas brasileiras perde dinheiro e clientes por falta de{' '}
              <span className="text-white/75">tecnologia aplicada ao negócio real.</span>
            </p>
          </div>
        </SectionReveal>

        {/* Problem cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROBLEMS.map((problem, i) => {
            const Icon = problem.icon
            return (
              <SectionReveal key={problem.title} delay={i * 80}>
                <GlowCard glow="blue" className="p-6 h-full flex flex-col gap-4 overflow-hidden">
                  {/* Gold tension strip */}
                  <div
                    className="absolute top-0 left-0 right-0 h-px"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent, rgba(255,223,0,0.32), transparent)',
                    }}
                  />
                  <div className="w-10 h-10 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0">
                    <Icon size={17} className="text-ffr-gold" style={{ opacity: 0.82 }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-ffr-white mb-2 leading-snug">
                      {problem.title}
                    </h3>
                    <p className="text-sm text-white/52 leading-relaxed">
                      {problem.description}
                    </p>
                  </div>
                </GlowCard>
              </SectionReveal>
            )
          })}
        </div>

        {/* Bottom hook */}
        <SectionReveal delay={360}>
          <p className="mt-14 text-center text-sm text-white/38">
            Se você se identificou com algum desses cenários,{' '}
            <span className="text-ffr-green/80">você está no lugar certo.</span>
          </p>
        </SectionReveal>

      </div>
    </section>
  )
}
