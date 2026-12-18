import { useEffect } from 'react'
import { startSmoothScroll } from './lib/scroll'
import { Header } from './components/ui/Header'
import { Hero } from './components/sections/Hero'
import { Steps } from './components/sections/Steps'
import { Gallery } from './components/sections/Gallery'
import { Simulation } from './components/sections/Simulation'
import { Faq } from './components/sections/Faq'
import { Closing } from './components/sections/Closing'
import { Footer } from './components/sections/Footer'

export default function App() {
  useEffect(() => startSmoothScroll(), [])

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Steps />
        <Gallery />
        <Simulation />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  )
}
