import { RefreshCw } from 'lucide-react'
import { SectionReveal } from '../ui/SectionReveal'
import { HOW_IT_WORKS } from '../../lib/constants'

export function ComoFunciona() {
  const last = HOW_IT_WORKS.length - 1

  return (
    <section
      id="como-funciona"
      className="relative py-24 md:py-32 overflow-hidden border-t border-white/[0.04]"
      aria-labelledby="como-funciona-heading"
    >
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none rounded-full"
        style={{
          bottom: '-5%', right: '-8%',
          width: 'min(55vw, 560px)', height: 'min(55vw, 560px)',
          background: 'radial-gradient(circle, rgba(0,156,59,0.10) 0%, transparent 65%)',
          filter: 'blur(70px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}
        <SectionReveal>
          <div className="max-w-2xl mb-16">
            <p className="text-[0.68rem] text-ffr-green/70 uppercase tracking-[0.28em] mb-4">
              Como Funciona
            </p>
            <h2
              id="como-funciona-heading"
              className="font-bold leading-tight tracking-tight mb-4 text-ffr-white"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}
            >
              Do diagnóstico ao lançamento
            </h2>
            <p className="text-white/50 text-base md:text-lg leading-relaxed">
              Um processo claro e estruturado para que você saiba{' '}
              <span className="text-white/75">exatamente o que acontece em cada etapa.</span>
            </p>
          </div>
        </SectionReveal>

        {/* Timeline */}
        <div className="max-w-2xl">
          {HOW_IT_WORKS.map((item, i) => {
            const isLast = i === last
            return (
              <SectionReveal key={item.step} delay={i * 60}>
                <div className="flex gap-5 md:gap-8">

                  {/* Left — number + connector */}
                  <div className="flex flex-col items-center w-10 shrink-0">
                    <div
                      className={`
                        w-10 h-10 rounded-full border flex items-center justify-center
                        text-sm font-bold shrink-0
                        ${isLast
                          ? 'bg-ffr-green/15 border-ffr-green/50 text-ffr-green anim-glow-pulse'
                          : 'bg-ffr-green/8 border-ffr-green/25 text-ffr-green/80'
                        }
                      `}
                    >
                      {isLast ? (
                        <RefreshCw size={15} className="text-ffr-green" />
                      ) : (
                        item.step
                      )}
                    </div>
                    {!isLast && (
                      <div
                        className="w-px flex-1 mt-2"
                        style={{
                          background: 'linear-gradient(180deg, rgba(0,156,59,0.28) 0%, rgba(0,156,59,0.06) 100%)',
                          minHeight: '32px',
                        }}
                      />
                    )}
                  </div>

                  {/* Right — content */}
                  <div className={`flex-1 pt-1.5 ${isLast ? 'pb-0' : 'pb-10'}`}>
                    <h3 className="text-sm font-semibold text-ffr-white mb-1.5">
                      {item.title}
                      {isLast && (
                        <span className="ml-2 text-[0.62rem] text-ffr-green/60 font-normal uppercase tracking-wider">
                          Contínuo
                        </span>
                      )}
                    </h3>
                    <p className="text-sm text-white/50 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                </div>
              </SectionReveal>
            )
          })}
        </div>

      </div>
    </section>
  )
}
