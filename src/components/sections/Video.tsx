import { Play } from 'lucide-react'
import { SectionReveal } from '../ui/SectionReveal'

export function Video() {
  return (
    <section
      id="video"
      className="relative py-20 md:py-28 overflow-hidden border-t border-white/[0.04]"
      aria-label="Vídeo institucional"
    >
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none rounded-full"
        style={{
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(70vw, 700px)', height: 'min(70vw, 700px)',
          background: 'radial-gradient(circle, rgba(0,156,59,0.08) 0%, transparent 65%)',
          filter: 'blur(70px)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-10">
            <p className="text-[0.68rem] text-ffr-green/70 uppercase tracking-[0.28em] mb-3">
              Apresentação
            </p>
            <h2
              className="font-bold text-ffr-white tracking-tight"
              style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}
            >
              Conheça a FFR do Brasil Technology
            </h2>
          </div>
        </SectionReveal>

        <SectionReveal delay={100}>
          {/* Video container — aspect 16/9 */}
          <div
            className="aspect-video relative rounded-2xl overflow-hidden border border-white/[0.07] group cursor-pointer"
            style={{
              background:
                'linear-gradient(135deg, rgba(0,5,20,0.95) 0%, rgba(0,39,118,0.18) 50%, rgba(0,156,59,0.10) 100%)',
              boxShadow: '0 0 80px rgba(0,156,59,0.08), 0 0 40px rgba(0,39,118,0.08)',
            }}
            role="img"
            aria-label="Vídeo institucional — em breve"
          >
            {/* Dot grid overlay */}
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />

            {/* Outer glow ring */}
            <div
              className="absolute inset-6 rounded-xl border border-ffr-green/[0.08] transition-all duration-500 group-hover:border-ffr-green/[0.18] group-hover:shadow-[0_0_60px_rgba(0,156,59,0.10)]"
            />

            {/* Center content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
              {/* Play button */}
              <div
                className="
                  w-16 h-16 md:w-20 md:h-20 rounded-full
                  border-2 border-ffr-green/40 bg-ffr-green/[0.10]
                  flex items-center justify-center
                  transition-all duration-300
                  group-hover:bg-ffr-green/[0.18] group-hover:border-ffr-green/70
                  group-hover:shadow-[0_0_40px_rgba(0,156,59,0.30)]
                "
                aria-hidden="true"
              >
                <Play
                  size={24}
                  className="text-ffr-green ml-0.5 md:w-7 md:h-7 transition-transform duration-300 group-hover:scale-110"
                  fill="currentColor"
                />
              </div>

              <div className="text-center">
                <p className="text-white/50 text-sm font-medium tracking-wide">
                  Vídeo institucional em breve
                </p>
                <p className="text-white/25 text-xs mt-1">
                  FFR do Brasil Technology
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
