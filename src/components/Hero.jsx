import { motion } from 'framer-motion'
import { HeroText, FadeUp } from './AnimatedText'

// SVG Icons inline — no react-icons
const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
)

const InstagramIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
)

const YoutubeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#0d0d0d"/>
  </svg>
)

const BehanceIcon = () => (
  <svg width="16" height="10" viewBox="0 0 50 32" fill="currentColor">
    <path d="M19.7 14.3c1.8-.9 2.8-2.4 2.8-4.6 0-4.4-3.3-6.2-7.2-6.2H0v24.5h15.8c4.2 0 7.9-2.1 7.9-6.8 0-2.9-1.4-5.2-4-6.9zM5.9 8.3h8.3c1.8 0 3.4.5 3.4 2.7 0 2-1.3 2.9-3.2 2.9H5.9V8.3zm9 15.4H5.9v-5.9h9.2c2.2 0 3.6 1 3.6 3.1 0 2-1.5 2.8-3.8 2.8zM37.5 7.2c-7.1 0-11.6 5-11.6 12 0 7.3 4.3 12 11.6 12 5.5 0 9.3-2.9 10.8-7.9H43c-.7 2.1-2.7 3.3-5.4 3.3-3.8 0-6-2.4-6-5.8h17.2c.1-.6.1-1.1.1-1.6 0-7-4.2-12-11.4-12zm-5.9 9.6c.3-3 2.4-5.1 5.8-5.1 3.3 0 5.3 2 5.5 5.1H31.6zM32.9 1h10.5v3.3H32.9z"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
)

const socials = [
  { icon: <InstagramIcon />, href: '#', label: 'Instagram' },
  { icon: <YoutubeIcon />, href: '#', label: 'YouTube' },
  { icon: <BehanceIcon />, href: '#', label: 'Behance' },
  { icon: <LinkedInIcon />, href: '#', label: 'LinkedIn' },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Background grid */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(200,242,64,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(200,242,64,0.03) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
      }}/>
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[120px] pointer-events-none"/>

      <div className="max-w-7xl mx-auto px-6 w-full">
        {/* Entirely centered content */}
        <div className="flex flex-col items-center text-center">

          {/* Greeting */}
          <motion.p
            className="font-poppins text-sm tracking-[4px] uppercase text-accent mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            Hey There I'm
          </motion.p>

          {/* Name */}
          <h1 className="font-bebas leading-none mb-3" style={{ fontSize: 'clamp(80px, 14vw, 160px)' }}>
            <HeroText text="JEEVA" className="text-white" delay={0.4} />
          </h1>

          {/* Title */}
          <h2 className="font-bebas leading-none text-accent mb-6" style={{ fontSize: 'clamp(28px, 4.5vw, 58px)' }}>
            <HeroText text="GRAPHIC DESIGNER" delay={0.6} />
          </h2>

          {/* Freelancer badge */}
          <motion.div
            className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <span className="w-8 h-[1px] bg-accent"/>
            <span className="font-poppins text-xs tracking-[4px] uppercase text-white/40">FREELANCER</span>
            <span className="w-8 h-[1px] bg-accent"/>
          </motion.div>

          {/* Bio */}
          <motion.p
            className="font-poppins text-sm text-white/50 leading-relaxed max-w-lg mb-10"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.7 }}
          >
            Graphic Designer based in Chennai with a passion for visual storytelling. Turning complex ideas into clean, impactful designs.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            className="flex flex-wrap gap-4 items-center justify-center mb-10"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.7 }}
          >
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-accent"
            >
              Get in Touch
              <ArrowRight />
            </button>
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline"
            >
              View Work
            </button>
          </motion.div>

          {/* Socials */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.6 }}
          >
            <span className="text-xs text-white/30 tracking-widest uppercase mr-2">Follow</span>
            {socials.map((s, i) => (
              <a key={i} href={s.href} aria-label={s.label} className="social-icon">{s.icon}</a>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          <span className="font-poppins text-[10px] tracking-[3px] uppercase text-white/30">Scroll</span>
          <motion.div
            className="w-[1px] h-12 bg-gradient-to-b from-accent/60 to-transparent"
            animate={{ scaleY: [1, 0.5, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </section>
  )
}
