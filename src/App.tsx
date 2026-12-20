import { Contact } from './components/Contact'
import { Devlog } from './components/Devlog'
import { Footer } from './components/Footer'
import { GameShowcase } from './components/GameShowcase'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Socials } from './components/Socials'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#socials">
        Skip to content
      </a>
      <div className="page-bg" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Socials />
        <GameShowcase />
        <Devlog />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
