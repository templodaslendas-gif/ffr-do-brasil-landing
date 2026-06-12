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
import { Video } from './components/sections/Video'
import { Contato } from './components/sections/Contato'
import { FAQ } from './components/sections/FAQ'
import { CTAFinal } from './components/sections/CTAFinal'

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
        <Video />
        <Contato />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
    </div>
  )
}

export default App
