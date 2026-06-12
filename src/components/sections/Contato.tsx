import { useState, type ChangeEvent, type FormEvent } from 'react'
import { CheckCircle, MessageCircle, Clock, MapPin, Gift } from 'lucide-react'
import { GlowCard } from '../ui/GlowCard'
import { SectionReveal } from '../ui/SectionReveal'
import { Button } from '../ui/Button'
import { COMPANY, WHATSAPP_URL } from '../../lib/constants'
import { cn } from '../../lib/utils'

const SERVICES = [
  'Sites Premium',
  'Landing Pages',
  'Sistema Sob Medida',
  'Automações Inteligentes',
  'Dashboard e Indicadores',
  'Integrações e IA',
  'Não sei ainda — quero um diagnóstico',
] as const

const TRUST = [
  { icon: Clock,   text: 'Resposta em até 24h' },
  { icon: MapPin,  text: 'Atendimento nacional' },
  { icon: Gift,    text: 'Diagnóstico sem compromisso' },
]

type FormState = {
  nome: string
  empresa: string
  whatsapp: string
  servico: string
  mensagem: string
}

const EMPTY: FormState = { nome: '', empresa: '', whatsapp: '', servico: '', mensagem: '' }

const field =
  'w-full bg-white/[0.05] border border-white/[0.10] rounded-lg px-4 py-3 ' +
  'text-sm text-ffr-white placeholder:text-white/28 ' +
  'focus:outline-none focus:border-ffr-green/40 focus:bg-white/[0.07] ' +
  'transition-colors duration-200'

const fieldErr = 'border-red-400/50 bg-red-500/[0.04]'
const label    = 'block text-[0.63rem] text-white/40 uppercase tracking-[0.18em] mb-1.5'

export function Contato() {
  const [form, setForm]     = useState<FormState>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, true>>>({})
  const [sent, setSent]     = useState(false)

  function update(key: keyof FormState) {
    return (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm(prev => ({ ...prev, [key]: e.target.value }))
      setErrors(prev => { const n = { ...prev }; delete n[key]; return n })
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const required: (keyof FormState)[] = ['nome', 'whatsapp', 'servico']
    const errs: typeof errors = {}
    required.forEach(k => { if (!form[k].trim()) errs[k] = true })
    if (Object.keys(errs).length) { setErrors(errs); return }

    const text = [
      'Olá, vim pelo site da FFR do Brasil Technology.',
      '',
      `*Nome:* ${form.nome}`,
      form.empresa   ? `*Empresa:* ${form.empresa}` : null,
      `*WhatsApp:* ${form.whatsapp}`,
      `*Serviço:* ${form.servico}`,
      form.mensagem  ? `*Mensagem:* ${form.mensagem}` : null,
    ].filter(Boolean).join('\n')

    window.open(`https://wa.me/${COMPANY.whatsapp.number}?text=${encodeURIComponent(text)}`, '_blank')
    setSent(true)
    setForm(EMPTY)
    setTimeout(() => setSent(false), 6000)
  }

  return (
    <section
      id="contato"
      className="relative py-24 md:py-32 overflow-hidden border-t border-white/[0.04]"
      aria-labelledby="contato-heading"
    >
      {/* Atmosphere */}
      <div aria-hidden="true" className="absolute pointer-events-none rounded-full"
        style={{ top: '10%', left: '-6%', width: 'min(55vw, 560px)', height: 'min(55vw, 560px)',
          background: 'radial-gradient(circle, rgba(0,156,59,0.11) 0%, transparent 65%)', filter: 'blur(65px)' }} />
      <div aria-hidden="true" className="absolute pointer-events-none rounded-full"
        style={{ bottom: '-8%', right: '-5%', width: 'min(50vw, 520px)', height: 'min(50vw, 520px)',
          background: 'radial-gradient(circle, rgba(0,39,118,0.12) 0%, transparent 65%)', filter: 'blur(65px)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left — heading + trust */}
          <SectionReveal>
            <div className="lg:pt-2">
              <p className="text-[0.68rem] text-ffr-green/70 uppercase tracking-[0.28em] mb-3">
                Contato
              </p>
              <h2 id="contato-heading" className="font-bold leading-tight tracking-tight mb-5 text-ffr-white"
                style={{ fontSize: 'clamp(1.875rem, 4vw, 3rem)' }}>
                Vamos construir algo juntos?
              </h2>
              <p className="text-white/55 text-base md:text-lg leading-relaxed mb-10">
                Preencha o formulário e receberemos sua solicitação pelo WhatsApp.{' '}
                <span className="text-white/75">Fazemos um diagnóstico gratuito antes de qualquer proposta.</span>
              </p>
              <div className="space-y-3">
                {TRUST.map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-md bg-ffr-green/[0.10] border border-ffr-green/[0.18] flex items-center justify-center shrink-0">
                      <Icon size={13} className="text-green-400" />
                    </div>
                    <span className="text-sm text-white/55">{text}</span>
                  </div>
                ))}
              </div>
              <div className="mt-10 pt-8 border-t border-white/[0.06]">
                <p className="text-xs text-white/30 mb-3">Prefere ir direto?</p>
                <Button href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                  variant="outline" size="sm" aria-label="Falar direto no WhatsApp">
                  <MessageCircle size={14} />
                  Falar no WhatsApp
                </Button>
              </div>
            </div>
          </SectionReveal>

          {/* Right — form */}
          <SectionReveal delay={100}>
            <GlowCard glow="green" className="p-6 md:p-8 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(0,212,81,0.35), transparent)' }} />

              {sent ? (
                <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                  <CheckCircle size={40} className="text-ffr-green" />
                  <p className="text-sm font-medium text-ffr-white">Solicitação enviada!</p>
                  <p className="text-sm text-white/50">
                    Você foi redirecionado para o WhatsApp.<br />Responderemos em breve.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="f-nome" className={label}>
                        Nome <span className="text-ffr-gold/60">*</span>
                      </label>
                      <input id="f-nome" type="text" placeholder="Seu nome"
                        autoComplete="name"
                        value={form.nome} onChange={update('nome')}
                        className={cn(field, errors.nome && fieldErr)} />
                    </div>
                    <div>
                      <label htmlFor="f-whatsapp" className={label}>
                        WhatsApp <span className="text-ffr-gold/60">*</span>
                      </label>
                      <input id="f-whatsapp" type="tel" placeholder="(00) 00000-0000"
                        autoComplete="tel"
                        value={form.whatsapp} onChange={update('whatsapp')}
                        className={cn(field, errors.whatsapp && fieldErr)} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="f-empresa" className={label}>Empresa</label>
                    <input id="f-empresa" type="text" placeholder="Nome da empresa (opcional)"
                      autoComplete="organization"
                      value={form.empresa} onChange={update('empresa')}
                      className={field} />
                  </div>

                  <div>
                    <label htmlFor="f-servico" className={label}>
                      Serviço de interesse <span className="text-ffr-gold/60">*</span>
                    </label>
                    <div className="relative">
                      <select id="f-servico" value={form.servico} onChange={update('servico')}
                        style={{ colorScheme: 'dark' }}
                        className={cn(field, 'appearance-none pr-10 cursor-pointer', errors.servico && fieldErr)}>
                        <option value="">Selecione um serviço</option>
                        {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <ChevronDownIcon />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="f-mensagem" className={label}>Mensagem</label>
                    <textarea id="f-mensagem" rows={3} placeholder="Conte um pouco sobre o seu projeto..."
                      value={form.mensagem} onChange={update('mensagem')}
                      className={cn(field, 'resize-none')} />
                  </div>

                  {Object.keys(errors).length > 0 && (
                    <p className="text-xs text-red-400/80">
                      Preencha os campos obrigatórios marcados com *.
                    </p>
                  )}

                  <button type="submit"
                    className="w-full bg-ffr-green text-white font-semibold text-sm py-3.5 rounded-xl transition-all duration-200 hover:bg-green-400 active:scale-[0.98] shadow-[0_0_20px_rgba(0,156,59,0.25)] hover:shadow-[0_0_32px_rgba(0,156,59,0.45)]">
                    Solicitar diagnóstico
                  </button>
                </form>
              )}
            </GlowCard>
          </SectionReveal>

        </div>
      </div>
    </section>
  )
}

function ChevronDownIcon() {
  return (
    <svg className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/40"
      width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
