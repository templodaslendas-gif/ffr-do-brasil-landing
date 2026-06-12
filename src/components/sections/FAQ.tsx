import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { GlowCard } from '../ui/GlowCard'
import { SectionReveal } from '../ui/SectionReveal'
import { FAQ_ITEMS } from '../../lib/constants'

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="relative py-24 md:py-32 overflow-hidden border-t border-white/[0.04]"
      aria-labelledby="faq-heading"
    >
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none rounded-full"
        style={{
          bottom: '-5%', right: '-5%',
          width: 'min(50vw, 520px)', height: 'min(50vw, 520px)',
          background: 'radial-gradient(circle, rgba(0,39,118,0.11) 0%, transparent 65%)',
          filter: 'blur(65px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[0.68rem] text-ffr-green/70 uppercase tracking-[0.28em] mb-4">
              Perguntas Frequentes
            </p>
            <h2
              id="faq-heading"
              className="font-bold leading-tight tracking-tight text-ffr-white"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}
            >
              Tire suas dúvidas
            </h2>
          </div>
        </SectionReveal>

        <SectionReveal delay={80}>
          <div className="max-w-3xl mx-auto">
            <GlowCard glow="green" className="overflow-hidden">
              {FAQ_ITEMS.map((item, i) => {
                const isOpen = openIdx === i
                const isLast = i === FAQ_ITEMS.length - 1
                return (
                  <div
                    key={item.question}
                    className={!isLast ? 'border-b border-white/[0.06]' : ''}
                  >
                    <button
                      className="w-full flex items-center justify-between px-6 py-5 text-left"
                      onClick={() => setOpenIdx(isOpen ? null : i)}
                      aria-expanded={isOpen}
                    >
                      <span className="text-sm md:text-base font-medium text-white/82 pr-6 leading-snug">
                        {item.question}
                      </span>
                      <ChevronDown
                        size={16}
                        className={`text-ffr-green/60 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>

                    {/* Accordion body — grid-rows animation */}
                    <div
                      className={`grid transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-5 text-sm text-white/52 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </GlowCard>
          </div>
        </SectionReveal>

      </div>
    </section>
  )
}
