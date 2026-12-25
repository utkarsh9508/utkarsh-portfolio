import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Marquee from './components/Marquee'
import Notice from './components/Notice'
import { about } from './data/about'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Education from './sections/Education'
import Achievements from './sections/Achievements'
import Contact from './sections/Contact'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="fixed top-3 left-4 z-[90] -translate-y-24 bg-ink px-4 py-2 font-semibold text-void focus:translate-y-0">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee items={about.developing} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Notice />
    </MotionConfig>
  )
}
