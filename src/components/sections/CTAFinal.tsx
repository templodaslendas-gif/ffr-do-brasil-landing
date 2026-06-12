import { ArrowRight, MessageCircle } from 'lucide-react'
import { SectionReveal } from '../ui/SectionReveal'
import { Button } from '../ui/Button'
import { WHATSAPP_URL } from '../../lib/constants'

export function CTAFinal() {
  return (
    <section
      id="cta"
      className="relative min-h-[65vh] flex flex-col justify-center py-24 md:py-32 overflow-hidden border-t border-white/[0.04] bg-surface-1"
      aria-labelledby="cta-heading"
    >
      {/* ── Background atmosphere ── */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">

        {/* Green glow — bottom center, dominant */}
        <div className="absolute rounded-full"
          style={{ bottom: '-20%', left: '50%', transform: 'translateX(-50%)',
            width: 'min(100vw, 1000px)', height: 'min(100vw, 1000px)',
            background: 'radial-gradient(circle, rgba(0,156,59,0.16) 0%, rgba(0,156,59,0.06) 35%, transparent 62%)',
            filter: 'blur(60px)' }} />

        {/* Green glow — left accent */}
        <div className="absolute rounded-full"
          style={{ top: '10%', left: '-8%',
            width: 'min(55vw, 560px)', height: 'min(55vw, 560px)',
            background: 'radial-gradient(circle, rgba(0,156,59,0.12) 0%, transparent 65%)',
            filter: 'blur(70px)' }} />

        {/* Blue glow — upper right */}
        <div className="absolute rounded-full"
          style={{ top: '-10%', right: '-5%',
            width: 'min(60vw, 640px)', height: 'min(60vw, 640px)',
            background: 'radial-gradient(circle, rgba(0,39,118,0.22) 0%, transparent 65%)',
            filter: 'blur(65px)' }} />

        {/* Gold diagonal line — subtle */}
        <div className="absolute inset-0 overflow-hidden">
          <div style={{ position: 'absolute', top: '-20%', right: '22%',
            width: '1px', height: '140%',
            background: 'linear-gradient(180deg, transparent 0%, transparent 15%, rgba(255,223,0,0.18) 38%, rgba(255,223,0,0.42) 52%, rgba(255,223,0,0.15) 70%, transparent 100%)',
            transform: 'rotate(-20deg)', transformOrigin: 'top center' }} />
        </div>

        {/* Concentric decorative rings */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="absolute w-[600px] h-[600px] rounded-full border border-white/[0.025]" />
          <div className="absolute w-[420px] h-[420px] rounded-full border border-ffr-green/[0.04]" />
          <div className="absolute w-[260px] h-[260px] rounded-full border border-ffr-gold/[0.05]" />
        </div>

        {/* Dot grid */}
        <div className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)',
          }} />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl mx-auto text-center">

          <SectionReveal>
            <p className="text-[0.68rem] text-ffr-green/70 uppercase tracking-[0.28em] mb-6">
              FFR do Brasil Technology
            </p>
          </SectionReveal>

          <SectionReveal delay={80}>
            <h2
              id="cta-heading"
              className="font-bold leading-[1.06] tracking-tight text-ffr-white mb-6"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.75rem)' }}
            >
              Sua empresa não precisa{' '}
              <span
                className="text-ffr-green"
                style={{ textShadow: '0 0 50px rgba(0,156,59,0.45)' }}
              >
                parecer pequena
              </span>{' '}
              no digital.
            </h2>
          </SectionReveal>

          <SectionReveal delay={180}>
            <p
              className="text-white/52 leading-relaxed mb-10 mx-auto"
              style={{ fontSize: 'clamp(1rem, 1.8vw, 1.2rem)', maxWidth: '42rem' }}
            >
              Com a estratégia certa, tecnologia bem aplicada e uma presença premium, seu negócio
              pode{' '}
              <span className="text-white/80">
                vender mais, atender melhor e crescer com mais autoridade.
              </span>
            </p>
          </SectionReveal>

          <SectionReveal delay={280}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Button
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
                aria-label="Começar meu projeto"
              >
                Começar meu projeto
                <ArrowRight size={17} />
              </Button>
              <Button
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
                aria-label="Falar no WhatsApp"
              >
                <MessageCircle size={16} />
                Falar no WhatsApp
              </Button>
            </div>
          </SectionReveal>

        </div>
      </div>
    </section>
  )
}
