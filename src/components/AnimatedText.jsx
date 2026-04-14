import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// Per-letter reveal on scroll
export function SplitText({
  text,
  className = '',
  delay = 0,
  stagger = 0.04,
  once = true,
  threshold = 0.3,
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, amount: threshold })

  const letters = text.split('')

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  }

  const child = {
    hidden: { y: '110%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <motion.span
      ref={ref}
      className={`inline-flex flex-wrap ${className}`}
      variants={container}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      aria-label={text}
    >
      {letters.map((letter, i) => (
        <span key={i} className="overflow-hidden inline-block" style={{ lineHeight: 1.1 }}>
          <motion.span
            className="inline-block"
            variants={child}
            style={{ willChange: 'transform' }}
          >
            {letter === ' ' ? '\u00A0' : letter}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

// Word-level split
export function SplitWords({
  text,
  className = '',
  delay = 0,
  stagger = 0.1,
  once = true,
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, amount: 0.2 })

  const words = text.split(' ')

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  }

  const child = {
    hidden: { y: '110%', opacity: 0 },
    visible: {
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <motion.span
      ref={ref}
      className={`inline-flex flex-wrap gap-x-[0.25em] ${className}`}
      variants={container}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={i} className="overflow-hidden inline-block">
          <motion.span className="inline-block" variants={child}>
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

// Hero entrance - staggered word animation (no scroll trigger, plays on load)
export function HeroText({ text, className = '', delay = 0 }) {
  const letters = text.split('')

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.025,
        delayChildren: delay,
      },
    },
  }

  const child = {
    hidden: { y: '120%', rotateX: -60, opacity: 0 },
    visible: {
      y: '0%',
      rotateX: 0,
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <motion.span
      className={`inline-flex flex-wrap ${className}`}
      variants={container}
      initial="hidden"
      animate="visible"
      style={{ perspective: 1000 }}
      aria-label={text}
    >
      {letters.map((letter, i) => (
        <span key={i} className="overflow-hidden inline-block" style={{ lineHeight: 1 }}>
          <motion.span
            className="inline-block"
            variants={child}
            style={{ willChange: 'transform' }}
          >
            {letter === ' ' ? '\u00A0' : letter}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

// Fade-in + slide up for blocks
export function FadeUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}
