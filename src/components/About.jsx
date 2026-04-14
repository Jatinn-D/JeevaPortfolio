import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SplitText, SplitWords, FadeUp } from './AnimatedText'
import { FiDownload } from 'react-icons/fi'
import { FiInstagram, FiYoutube } from 'react-icons/fi'
import { SiBehance } from 'react-icons/si'
import { TfiLinkedin } from "react-icons/tfi";

const skills = [
  { name: 'Photoshop', short: 'Ps', color: '#31A8FF' },
  { name: 'Illustrator', short: 'Ai', color: '#FF9A00' },
  { name: 'After Effects', short: 'Ae', color: '#9999FF' },
  { name: 'Premiere Pro', short: 'Pr', color: '#9999FF' },
  { name: 'InDesign', short: 'Id', color: '#FF3366' },
]

function SkillIcon({ skill, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <motion.div
      ref={ref}
      className="flex flex-col items-center gap-2"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
    >
      <div
        className="w-12 h-12 rounded-lg flex items-center justify-center font-bebas text-sm tracking-wider"
        style={{
          background: `${skill.color}18`,
          border: `1px solid ${skill.color}40`,
          color: skill.color,
          fontSize: '14px',
        }}
      >
        {skill.short}
      </div>
      <span className="font-poppins text-[10px] text-white/40 tracking-wider">{skill.name}</span>
    </motion.div>
  )
}

export default function About() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section id="about" ref={sectionRef} className="py-28 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-accent/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <FadeUp>
          <div className="flex items-center gap-4 mb-16">
            <div className="section-line" />
            <span className="font-poppins text-xs tracking-[4px] uppercase text-accent">
              About Me
            </span>
          </div>
        </FadeUp>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - big heading + text */}
          <div>
            <div className="mb-8 overflow-hidden">
              <h2
                className="font-bebas leading-none text-white"
                style={{ fontSize: 'clamp(48px, 7vw, 90px)' }}
              >
                <SplitText text="ABOUT" delay={0} stagger={0.05} />
              </h2>
            </div>

            <FadeUp delay={0.2}>
              <p className="font-poppins text-sm leading-[1.9] text-white/55 mb-6">
                Hi, I'm{' '}
                <span className="text-accent font-semibold">Jeevanantham!</span> I am a Graphic
                Designer based in Chennai with a passion for visual storytelling. With a background
                in animation production from my time at{' '}
                <span className="text-white/80">Triland Animation Studio</span> and a diverse
                freelance portfolio, I love turning complex ideas into clean, impactful designs.
              </p>
            </FadeUp>

            <FadeUp delay={0.3}>
              <p className="font-poppins text-sm leading-[1.9] text-white/55 mb-8">
                I am currently finishing my degree at{' '}
                <span className="text-white/80">SRM Ramapuram</span> and am always looking for the
                next creative challenge to bring brands to life.
              </p>
            </FadeUp>

            {/* Download Resume */}
            <FadeUp delay={0.4}>
              <a href="#" className="btn-accent inline-flex w-fit">
                Download Resume
                <FiDownload size={16} />
              </a>
            </FadeUp>

            {/* Socials */}
            <FadeUp delay={0.5}>
              <div className="flex items-center gap-3 mt-8">
                <span className="font-poppins text-xs text-white/30 tracking-widest uppercase mr-2">
                  Follow me on
                </span>
                {[
                  { icon: <FiInstagram size={14} />, href: '#' },
                  { icon: <FiYoutube size={14} />, href: '#' },
                  { icon: <SiBehance size={14} />, href: '#' },
                  { icon: <TfiLinkedin size={14} />, href: '#' },
                ].map((s, i) => (
                  <a key={i} href={s.href} className="social-icon">
                    {s.icon}
                  </a>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Right - skills */}
          <div>
            <FadeUp delay={0.1}>
              <h3 className="font-bebas text-3xl text-white tracking-wider mb-10">
                <SplitText text="SKILLS" stagger={0.06} />
              </h3>
            </FadeUp>

            {/* Skill icons row */}
            <div className="flex flex-wrap gap-6 mb-12">
              {skills.map((skill, i) => (
                <SkillIcon key={skill.name} skill={skill} delay={0.15 * i} />
              ))}
            </div>

            {/* Skill bars */}
            {[
              { label: 'Graphic Design', pct: 92 },
              { label: 'Photo Manipulation', pct: 88 },
              { label: 'Typography', pct: 85 },
              { label: 'Brand Identity', pct: 80 },
              { label: 'Motion Graphics', pct: 75 },
            ].map((bar, i) => (
              <SkillBar key={bar.label} {...bar} delay={0.1 * i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function SkillBar({ label, pct, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <span className="font-poppins text-xs text-white/60 tracking-wider">{label}</span>
        <span className="font-bebas text-accent text-sm">{pct}%</span>
      </div>
      <div className="h-[3px] bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-accent rounded-full origin-left"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{
            duration: 1.2,
            delay: delay + 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
