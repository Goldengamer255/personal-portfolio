import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import BeyondCode from './components/BeyondCode'
import Certifications from './components/Certifications'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import PixelTrail from './components/PixelTrail'
import Projects from './components/Projects'
import SideDots from './components/SideDots'
import SideSquares from './components/SideSquares'
import Toolbox from './components/Toolbox'

export default function App() {
  // Links like /#projects: the section only exists after React renders it.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    // Motion skips movement for people who have asked their device to reduce it.
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <PixelTrail />
      <SideSquares />
      <Header />
      <SideDots />
      <main>
        <Hero />
        <Marquee />
        <Toolbox />
        <Certifications />
        <Projects />
        <Experience />
        <BeyondCode />
      </main>
      <Footer />
    </MotionConfig>
  )
}
