import { MapPin, Wifi, Code2, Layers, Headphones, ArrowRight } from 'lucide-react'
import { GlowCard } from '../ui/GlowCard'
import { SectionReveal } from '../ui/SectionReveal'
import { Button } from '../ui/Button'
import { WHATSAPP_URL } from '../../lib/constants'

const ATTRS = [
  { icon: MapPin,     label: 'Localização',   value: 'Paraná · Brasil inteiro' },
  { icon: Wifi,       label: 'Atendimento',   value: 'Nacional · 100% online' },
  { icon: Code2,      label: 'Stack',         value: 'React · TypeScript · Node.js · n8n' },
  { icon: Layers,     label: 'Especialidade', value: 'Sites · Sistemas · Automações' },
  { icon: Headphones, label: 'Pós-entrega',   value: 'Suporte e evolução contínua' },
] as const

export function Sobre() {
  return (
    <section
      id="sobre"
      className="relative py-24 md:py-32 overflow-hidden border-t border-white/[0.04]"
      aria-labelledby="sobre-heading"
    >
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none rounded-full"
        style={{
          top: '10%', left: '-8%',
          width: 'min(60vw, 640px)', height: 'min(60vw, 640px)',
          background: 'radial-gradient(circle, rgba(0,156,59,0.11) 0%, transparent 65%)',
          filter: 'blur(65px)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute pointer-events-none rounded-full"
        style={{
          bottom: '-10%', right: '-5%',
          width: 'min(50vw, 520px)', height: 'min(50vw, 520px)',
          background: 'radial-gradient(circle, rgba(0,39,118,0.12) 0%, transparent 65%)',
          filter: 'blur(65px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — description */}
          <SectionReveal>
            <div>
              <p className="text-[0.68rem] text-ffr-green/70 uppercase tracking-[0.28em] mb-4">
                Sobre
              </p>
              <h2
                id="sobre-heading"
                className="font-bold leading-tight tracking-tight mb-6 text-ffr-white"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}
              >
                Tecnologia com visão de negócio
              </h2>
              <div className="space-y-4 text-white/55 text-base leading-relaxed mb-8">
                <p>
                  Somos uma empresa de tecnologia focada em resultado real. Desenvolvemos sites,
                  sistemas e automações para empresas que querem crescer com consistência —
                  <span className="text-white/80"> sem atalhos, sem entregas genéricas, sem desaparecer depois do projeto.</span>
                </p>
                <p>
                  Com base no Paraná e atendimento em todo o Brasil, combinamos desenvolvimento
                  técnico de alto nível com visão estratégica de negócio. Do diagnóstico ao
                  suporte pós-entrega,{' '}
                  <span className="text-white/80">cuidamos de cada etapa com responsabilidade.</span>
                </p>
              </div>
              <Button
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
                aria-label="Falar com a equipe no WhatsApp"
              >
                Falar com a equipe
                <ArrowRight size={17} />
              </Button>
            </div>
          </SectionReveal>

          {/* Right — attributes panel */}
          <SectionReveal delay={120}>
            <GlowCard glow="green" className="p-6 md:p-8 overflow-hidden">
              {/* Green accent strip */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, rgba(0,212,81,0.35), transparent)',
                }}
              />

              <p className="text-[0.65rem] text-white/30 uppercase tracking-[0.25em] mb-6">
                FFR do Brasil Technology
              </p>

              <div className="space-y-5">
                {ATTRS.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-md bg-ffr-green/[0.08] border border-ffr-green/[0.15] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={13} className="text-green-400" />
                    </div>
                    <div>
                      <p className="text-[0.62rem] text-white/35 uppercase tracking-[0.18em] mb-0.5">
                        {label}
                      </p>
                      <p className="text-sm text-white/72 leading-snug">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlowCard>
          </SectionReveal>

        </div>
      </div>
    </section>
  )
}
