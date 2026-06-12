import { ArrowDown, ArrowRight } from 'lucide-react'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { WHATSAPP_URL } from '../../lib/constants'

const BADGES = [
  'Sites Premium',
  'Sistemas Sob Medida',
  'Automações Inteligentes',
  'Atendimento Nacional',
] as const

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden bg-ffr-black"
      aria-label="FFR do Brasil Technology — Transformação Digital"
    >
      {/* ── Atmospheric layer ── */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">

        {/* Green glow primary — lower left, maior presença */}
        <div
          className="absolute rounded-full"
          style={{
            bottom: '-18%', left: '-10%',
            width: 'min(90vw, 980px)', height: 'min(90vw, 980px)',
            background: 'radial-gradient(circle, rgba(0,156,59,0.22) 0%, rgba(0,156,59,0.09) 35%, transparent 60%)',
            filter: 'blur(55px)',
          }}
        />

        {/* Green glow secondary — centro-esquerdo, envolve o texto */}
        <div
          className="absolute rounded-full"
          style={{
            top: '30%', left: '-5%',
            width: 'min(50vw, 520px)', height: 'min(50vw, 520px)',
            background: 'radial-gradient(circle, rgba(0,156,59,0.10) 0%, rgba(0,156,59,0.03) 45%, transparent 70%)',
            filter: 'blur(70px)',
          }}
        />

        {/* Blue glow — upper right, mais profundo e saturado */}
        <div
          className="absolute rounded-full"
          style={{
            top: '-10%', right: '-5%',
            width: 'min(75vw, 880px)', height: 'min(75vw, 880px)',
            background: 'radial-gradient(circle, rgba(0,39,118,0.34) 0%, rgba(0,39,118,0.12) 38%, transparent 65%)',
            filter: 'blur(68px)',
          }}
        />

        {/* Gold diagonal line — mais visível, 2px */}
        <div className="absolute inset-0 overflow-hidden">
          {/* crisp line — 2px, pico 0.70 */}
          <div
            style={{
              position: 'absolute',
              top: '-20%', right: '31%',
              width: '2px', height: '140%',
              background:
                'linear-gradient(180deg, transparent 0%, transparent 8%, rgba(255,223,0,0.18) 30%, rgba(255,223,0,0.70) 50%, rgba(255,223,0,0.20) 72%, transparent 100%)',
              transform: 'rotate(-22deg)',
              transformOrigin: 'top center',
            }}
          />
          {/* atmospheric spread — mais largo */}
          <div
            style={{
              position: 'absolute',
              top: '-20%', right: '30.2%',
              width: '22px', height: '140%',
              background:
                'linear-gradient(180deg, transparent 0%, transparent 8%, rgba(255,223,0,0.03) 30%, rgba(255,223,0,0.09) 50%, rgba(255,223,0,0.03) 72%, transparent 100%)',
              transform: 'rotate(-22deg)',
              transformOrigin: 'top center',
              filter: 'blur(7px)',
            }}
          />
        </div>

        {/* Dot grid — fades toward right */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.055) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            maskImage: 'radial-gradient(ellipse 65% 75% at 25% 50%, black 10%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 65% 75% at 25% 50%, black 10%, transparent 100%)',
          }}
        />
      </div>

      {/* ── Abstract tech sphere ── */}
      <TechSphere />

      {/* ── Main content ── */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full pt-24 pb-12 md:pt-32 md:pb-16">
          <div className="max-w-[54rem]">

            {/* Eyebrow badges */}
            <div className="flex flex-wrap gap-2 mb-8 anim-fade-up d-0">
              {BADGES.map(b => (
                <Badge key={b} variant="tag" className="text-[0.68rem] tracking-wide py-1">
                  {b}
                </Badge>
              ))}
            </div>

            {/* Headline */}
            <h1
              className="font-bold leading-[1.08] tracking-tight mb-6 anim-fade-up d-200"
              style={{ fontSize: 'clamp(2rem, 5.5vw, 4.25rem)' }}
            >
              <span className="text-ffr-white">Transformamos </span>
              <span className="text-white/68">empresas comuns em </span>
              <span
                className="text-ffr-green"
                style={{ textShadow: '0 0 60px rgba(0,156,59,0.55)' }}
              >
                negócios mais eficientes,{' '}
              </span>
              <span className="text-white/68">mais visíveis e </span>
              <span className="text-ffr-white">mais lucrativos.</span>
            </h1>

            {/* Subtitle */}
            <p
              className="text-white/55 leading-relaxed max-w-[42rem] mb-10 anim-fade-up d-400"
              style={{ fontSize: 'clamp(1rem, 1.8vw, 1.2rem)' }}
            >
              Sites premium, sistemas sob medida e automações inteligentes para empresas
              que querem{' '}
              <span className="text-white/82">
                crescer com tecnologia aplicada ao mundo real.
              </span>
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 anim-fade-up d-600">
              <Button
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
                aria-label="Começar meu projeto via WhatsApp"
              >
                Começar meu projeto
                <ArrowRight size={17} />
              </Button>
              <Button
                href="#solucoes"
                variant="outline"
                size="lg"
                aria-label="Ver as soluções da FFR"
              >
                Ver soluções
              </Button>
            </div>

          </div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div className="relative z-10 flex justify-center pb-10 anim-fade-in d-1000">
        <a
          href="#problema"
          aria-label="Ir para a próxima seção"
          className="flex flex-col items-center gap-2 text-white/25 hover:text-white/50 transition-colors duration-300"
        >
          <span className="text-[0.58rem] uppercase tracking-[0.3em]">Scroll</span>
          <ArrowDown size={13} className="anim-scroll-bounce" />
        </a>
      </div>
    </section>
  )
}

function TechSphere() {
  return (
    <div
      aria-hidden="true"
      className="absolute pointer-events-none hidden md:block"
      style={{
        right: '-4%',
        top: '50%',
        transform: 'translateY(-50%)',
        width: 'min(48vw, 580px)',
        aspectRatio: '1 / 1',
        opacity: 0.26,
      }}
    >
      <svg
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          {/* Esfera — corpo azul profundo */}
          <radialGradient id="sphereBody" cx="35%" cy="32%" r="65%">
            <stop offset="0%"   stopColor="rgba(0,70,200,0.60)" />
            <stop offset="35%"  stopColor="rgba(0,39,118,0.50)" />
            <stop offset="70%"  stopColor="rgba(0,18,58,0.38)" />
            <stop offset="100%" stopColor="rgba(0,5,20,0.10)" />
          </radialGradient>
          {/* Rim light sutil no lado direito */}
          <radialGradient id="sphereRim" cx="72%" cy="68%" r="40%">
            <stop offset="0%"   stopColor="rgba(0,39,118,0.22)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          {/* Atmosfera externa */}
          <radialGradient id="sphereAtmo" cx="50%" cy="50%" r="50%">
            <stop offset="75%"  stopColor="transparent" />
            <stop offset="88%"  stopColor="rgba(0,39,118,0.12)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Outer atmosphere ring */}
        <circle cx="250" cy="250" r="215" fill="url(#sphereAtmo)" />

        {/* Sphere body — azul profundo */}
        <circle cx="250" cy="250" r="195" fill="url(#sphereBody)" />
        <circle cx="250" cy="250" r="195" fill="url(#sphereRim)" />

        {/* Equatorial green band — referência abstrata à faixa da bandeira */}
        <ellipse
          cx="250" cy="250" rx="195" ry="45"
          stroke="rgba(0,156,59,0.10)" strokeWidth="22" fill="none"
        />

        {/* Latitude lines */}
        <ellipse cx="250" cy="250" rx="195" ry="28"  stroke="rgba(255,255,255,0.10)" strokeWidth="0.5" />
        <ellipse cx="250" cy="250" rx="195" ry="82"  stroke="rgba(255,255,255,0.07)" strokeWidth="0.5" />
        <ellipse cx="250" cy="250" rx="195" ry="140" stroke="rgba(255,255,255,0.05)" strokeWidth="0.4" />
        <ellipse cx="250" cy="250" rx="195" ry="186" stroke="rgba(255,255,255,0.03)" strokeWidth="0.4" />

        {/* Meridian lines */}
        <ellipse cx="250" cy="250" rx="32"  ry="195" stroke="rgba(255,255,255,0.09)" strokeWidth="0.5" />
        <ellipse cx="250" cy="250" rx="96"  ry="195" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
        <ellipse cx="250" cy="250" rx="156" ry="195" stroke="rgba(255,255,255,0.04)" strokeWidth="0.4" />

        {/* Sphere outline */}
        <circle cx="250" cy="250" r="195" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" fill="none" />

        {/* GREEN orbit — dominante, referência ao arco verde */}
        <ellipse
          cx="250" cy="250" rx="242" ry="76"
          stroke="rgba(0,212,81,0.90)" strokeWidth="1.6"
          style={{
            animation: 'rotateSlow 20s linear infinite',
            transformBox: 'fill-box',
            transformOrigin: 'center',
          }}
        />

        {/* Blue orbit */}
        <ellipse
          cx="250" cy="250" rx="258" ry="64"
          stroke="rgba(26,79,196,0.70)" strokeWidth="0.9"
          style={{
            animation: 'rotateSlow 15s linear infinite reverse',
            transformBox: 'fill-box',
            transformOrigin: 'center',
          }}
        />

        {/* Gold orbit — fino, detalhes */}
        <ellipse
          cx="250" cy="250" rx="222" ry="54"
          stroke="rgba(255,223,0,0.52)" strokeWidth="0.7"
          style={{
            animation: 'rotateSlow 27s linear infinite',
            transformBox: 'fill-box',
            transformOrigin: 'center',
          }}
        />

        {/* Core */}
        <circle cx="250" cy="250" r="32" stroke="rgba(0,212,81,0.50)" strokeWidth="1.2" fill="rgba(0,60,140,0.12)" />
        <circle cx="250" cy="250" r="14" fill="rgba(0,212,81,0.22)" />

        {/* Orbit nodes */}
        <circle cx="250" cy="174" r="3.5" fill="rgba(0,212,81,0.95)" />
        <circle cx="445" cy="264" r="2.5" fill="rgba(26,79,196,0.90)" />
        <circle cx="128" cy="240" r="2.0" fill="rgba(255,223,0,0.90)" />

        {/* ── Constelação dourada abstrata ──
            Pontos espalhados ao redor da esfera, evocam céu estrelado
            sem replicar literalmente a bandeira                        */}
        <circle cx="44"  cy="98"  r="1.6" fill="rgba(255,223,0,0.62)" />
        <circle cx="76"  cy="138" r="1.0" fill="rgba(255,223,0,0.42)" />
        <circle cx="52"  cy="178" r="1.3" fill="rgba(255,223,0,0.52)" />
        <circle cx="174" cy="42"  r="1.7" fill="rgba(255,223,0,0.58)" />
        <circle cx="226" cy="24"  r="1.1" fill="rgba(255,223,0,0.40)" />
        <circle cx="296" cy="38"  r="1.4" fill="rgba(255,223,0,0.50)" />
        <circle cx="456" cy="118" r="1.5" fill="rgba(255,223,0,0.55)" />
        <circle cx="478" cy="188" r="1.0" fill="rgba(255,223,0,0.38)" />
        <circle cx="48"  cy="354" r="1.4" fill="rgba(255,223,0,0.50)" />
        <circle cx="82"  cy="398" r="1.0" fill="rgba(255,223,0,0.38)" />
        <circle cx="442" cy="392" r="1.5" fill="rgba(255,223,0,0.55)" />
        <circle cx="472" cy="446" r="0.9" fill="rgba(255,223,0,0.32)" />
      </svg>
    </div>
  )
}
