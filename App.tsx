import { MotionConfig } from 'motion/react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Welcome } from './components/Welcome'
import { Experiences } from './components/Experiences'
import { Moments } from './components/Moments'
import { Gallery } from './components/Gallery'
import { Cinema } from './components/Cinema'
import { Booking } from './components/Booking'
import { Location } from './components/Location'
import { Contact } from './components/Contact'
import { Footer, WhatsAppFloat } from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-crema focus:px-4 focus:py-2">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        <Welcome />
        <Experiences />
        <Moments />
        <Gallery />
        <Cinema />
        <Booking />
        <Location />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </MotionConfig>
  )
}
