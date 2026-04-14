import { motion } from 'framer-motion'
import { FiArrowUp } from 'react-icons/fi'

function BirdLogo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M10 38 C14 28, 22 16, 38 12 C34 22, 26 28, 24 32 C30 24, 34 18, 34 18 C28 26, 20 34, 10 38Z"
        fill="#c8f240"
      />
      <circle cx="36" cy="13" r="2" fill="#c8f240" opacity="0.5" />
    </svg>
  )
}

const navLinks = ['Home', 'About', 'Projects', 'Gallery', 'Contact']

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const scrollTo = (section) => {
    document.getElementById(section.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-accent/3 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Top row */}
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BirdLogo size={36} />
              <div className="flex flex-col leading-none">
                <span className="font-bebas text-[13px] tracking-[3px] text-accent">
                  VISIONARYBLEND
                </span>
                <span className="font-poppins text-[9px] tracking-[4px] text-white/30 uppercase">
                  DESIGN ART
                </span>
              </div>
            </div>
            <p className="font-poppins text-xs text-white/35 leading-relaxed max-w-xs">
              Graphic Designer based in Chennai. Turning complex ideas into clean, impactful visual stories.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="font-poppins text-xs text-white/25 tracking-widest uppercase mb-5">
              Navigation
            </p>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(link)}
                    className="font-poppins text-sm text-white/45 hover:text-accent transition-colors tracking-wide"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <p className="font-poppins text-xs text-white/25 tracking-widest uppercase mb-5">
              Contact
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:jeeva@visionaryblend.com"
                className="font-poppins text-sm text-white/45 hover:text-accent transition-colors"
              >
                jeeva@visionaryblend.com
              </a>
              <p className="font-poppins text-sm text-white/45">Chennai, Tamil Nadu</p>
              <p className="font-poppins text-sm text-accent/70">Available for freelance</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-white/5 mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-poppins text-[11px] text-white/25 tracking-wider">
            Portfolio 2.0 © 2025{' '}
            <span className="text-accent/60">JEEVA</span>
          </p>

          <p className="font-poppins text-[11px] text-white/20">
            Built with React + Framer Motion + Lenis
          </p>

          {/* Back to top */}
          <motion.button
            onClick={scrollTop}
            className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:border-accent/50 hover:text-accent transition-all"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.9 }}
            title="Back to top"
          >
            <FiArrowUp size={15} />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
