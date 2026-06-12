import './styles/animations.css'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { Problema } from './components/sections/Problema'
import { Solucoes } from './components/sections/Solucoes'
import { Portfolio } from './components/sections/Portfolio'
import { ComoFunciona } from './components/sections/ComoFunciona'
import { Diferenciais } from './components/sections/Diferenciais'
import { Sobre } from './components/sections/Sobre'
import { SectionReveal } from './components/ui/SectionReveal'
import { cn } from './lib/utils'

interface PlaceholderProps {
  id: string
  label: string
  minHeight?: string
  first?: boolean
}

function SectionPlaceholder({ id, label, minHeight = 'min-h-[60vh]', first }: PlaceholderProps) {
  const inner = (
    <section
      id={id}
      className={cn(
        minHeight,
        'flex items-center justify-center border-b border-white/[0.04] relative overflow-hidden',
      )}
    >
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="text-center relative z-10">
        <p className="text-[0.65rem] text-ffr-green/40 uppercase tracking-[0.25em] mb-3">
          Em construção
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-white/15 tracking-tight">
          {label}
        </h2>
      </div>
    </section>
  )

  if (first) return inner
  return <SectionReveal>{inner}</SectionReveal>
}

const SECTIONS: PlaceholderProps[] = [
  { id: 'video',         label: 'Vídeo de Apresentação',  minHeight: 'min-h-[40vh]' },
  { id: 'contato',       label: 'Captura de Leads'        },
  { id: 'faq',           label: 'FAQ',                    minHeight: 'min-h-[50vh]' },
  { id: 'cta',           label: 'CTA Final',              minHeight: 'min-h-[50vh]' },
]

function App() {
  return (
    <div className="min-h-screen bg-ffr-black text-ffr-white">
      <Header />
      <main>
        <Hero />
        <Problema />
        <Solucoes />
        <Portfolio />
        <ComoFunciona />
        <Diferenciais />
        <Sobre />
        {SECTIONS.map(s => (
          <SectionPlaceholder key={s.id} {...s} />
        ))}
      </main>
      <Footer />
    </div>
  )
}

export default App
