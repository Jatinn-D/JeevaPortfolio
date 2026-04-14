import { motion } from 'framer-motion'
import { HeroText, FadeUp } from './AnimatedText'
import { FiArrowDownRight } from 'react-icons/fi'
import { FiInstagram, FiYoutube } from 'react-icons/fi'
import { SiBehance } from 'react-icons/si'
import { TfiLinkedin } from "react-icons/tfi";

// Jeeva's actual photo placeholder — user should replace with their real image
const PHOTO_URL = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80'

function Cursor() {
  return (
    <motion.div
      className="hidden lg:block fixed w-3 h-3 rounded-full bg-accent pointer-events-none z-[9998] mix-blend-difference"
      style={{ top: 0, left: 0 }}
      animate={{}}
    />
  )
}

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Background grid lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(200,242,64,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(200,242,64,0.03) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Gradient blob */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-accent/3 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="order-2 lg:order-1">
            {/* Greeting */}
            <motion.p
              className="font-poppins text-sm tracking-[4px] uppercase text-accent mb-4"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              Hey There I'm
            </motion.p>

            {/* Name */}
            <div className="mb-2">
              <h1
                className="font-bebas leading-none"
                style={{ fontSize: 'clamp(70px, 10vw, 130px)' }}
              >
                <HeroText text="JEEVA" className="text-white" delay={0.4} />
              </h1>
            </div>

            {/* Title */}
            <div className="mb-4">
              <h2
                className="font-bebas leading-none text-accent"
                style={{ fontSize: 'clamp(32px, 5vw, 64px)' }}
              >
                <HeroText text="GRAPHIC DESIGNER" delay={0.6} />
              </h2>
            </div>

            {/* Freelancer badge */}
            <motion.div
              className="inline-flex items-center gap-2 mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              <span className="w-8 h-[1px] bg-accent" />
              <span className="font-poppins text-xs tracking-[4px] uppercase text-white/50">
                FREELANCER
              </span>
            </motion.div>

            {/* About blurb */}
            <motion.p
              className="font-poppins text-sm text-white/50 leading-relaxed max-w-md mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.7 }}
            >
              Graphic Designer based in Chennai with a passion for visual storytelling. Turning complex ideas into clean, impactful designs.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              className="flex flex-wrap gap-4 items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.7 }}
            >
              <button onClick={scrollToContact} className="btn-accent">
                Get in Touch
                <FiArrowDownRight size={16} />
              </button>
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline"
              >
                View Work
              </button>
            </motion.div>

            {/* Social icons */}
            <motion.div
              className="flex items-center gap-3 mt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.6 }}
            >
              <span className="text-xs text-white/30 tracking-widest uppercase mr-2">Follow</span>
              {[
                { icon: <FiInstagram size={15} />, href: '#' },
                { icon: <FiYoutube size={15} />, href: '#' },
                { icon: <SiBehance size={15} />, href: '#' },
                { icon: <TfiLinkedin size={15} />, href: '#' },
              ].map((s, i) => (
                <a key={i} href={s.href} className="social-icon">
                  {s.icon}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right - Photo */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative frame */}
              <motion.div
                className="absolute -inset-4 border border-accent/20 rounded-2xl"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
              />
              <motion.div
                className="absolute -bottom-6 -right-6 w-32 h-32 border border-accent/40 rounded-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.8 }}
              />

              {/* Photo */}
              <motion.div
                className="relative w-72 h-96 lg:w-80 lg:h-[450px] rounded-2xl overflow-hidden"
                initial={{ opacity: 0, scale: 0.85, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={PHOTO_URL}
                  alt="Jeevanantham - Graphic Designer"
                  className="w-full h-full object-cover"
                />
                {/* Accent overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-accent/20 via-transparent to-transparent" />
              </motion.div>

              {/* Floating badge */}
              <motion.div
                className="absolute -left-8 top-12 bg-[#141414] border border-accent/30 rounded-xl px-4 py-3 hidden lg:block"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4, duration: 0.7 }}
              >
                <p className="font-bebas text-2xl text-accent leading-none">3+</p>
                <p className="font-poppins text-[10px] text-white/50 tracking-wider">Years Exp.</p>
              </motion.div>

              <motion.div
                className="absolute -bottom-4 left-0 bg-accent rounded-xl px-4 py-3 hidden lg:block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.7 }}
              >
                <p className="font-bebas text-lg text-dark leading-none">AVAILABLE FOR WORK</p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="w-2 h-2 rounded-full bg-dark animate-pulse" />
                  <p className="font-poppins text-[9px] text-dark/70 tracking-wider">Freelance</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          <span className="font-poppins text-[10px] tracking-[3px] uppercase text-white/30">
            Scroll
          </span>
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
