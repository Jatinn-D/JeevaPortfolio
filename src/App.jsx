import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLenis } from './hooks/useLenis'

import Loader from './components/Loader'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Projects from './components/Projects'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  useLenis()

  // Prevent body scroll during loader
  useEffect(() => {
    if (!loaded) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [loaded])

  return (
    <div className="noise-overlay relative bg-dark min-h-screen" style={{ cursor: 'none' }}>
      {/* Custom cursor — desktop only */}
      <CustomCursor />

      {/* Preloader */}
      <AnimatePresence mode="wait">
        {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {/* Main site — fades in after loader */}
      <AnimatePresence>
        {loaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <Navbar />

            <main>
              {/* ─── HERO ─── */}
              <Hero />

              {/* ─── MARQUEE STRIP ─── */}
              <Marquee />

              {/* ─── ABOUT ─── */}
              <About />

              {/* ─── MARQUEE (inverted) ─── */}
              <Marquee inverted />

              {/* ─── PROJECTS ─── */}
              <Projects />

              {/* ─── GALLERY ─── */}
              <Gallery />

              {/* ─── CONTACT ─── */}
              <Contact />
            </main>

            {/* ─── FOOTER ─── */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
