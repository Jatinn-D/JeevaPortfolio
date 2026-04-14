import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const total = 1200 // ms
    const interval = 16
    const steps = total / interval
    let current = 0

    const timer = setInterval(() => {
      current++
      const pct = Math.min(100, Math.round((current / steps) * 100))
      setProgress(pct)
      if (pct >= 100) {
        clearInterval(timer)
        setTimeout(() => {
          setDone(true)
          setTimeout(onComplete, 600)
        }, 200)
      }
    }, interval)

    return () => clearInterval(timer)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[9999] bg-[#0d0d0d] flex flex-col items-center justify-center"
          exit={{
            clipPath: 'inset(0 0 100% 0)',
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* Logo */}
          <motion.div
            className="flex flex-col items-center gap-2 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path
                d="M10 38 C14 28, 22 16, 38 12 C34 22, 26 28, 24 32 C30 24, 34 18, 34 18 C28 26, 20 34, 10 38Z"
                fill="#c8f240"
              />
              <circle cx="36" cy="13" r="2" fill="#c8f240" opacity="0.5" />
            </svg>
            <span className="font-bebas text-base tracking-[4px] text-accent">VISIONARYBLEND</span>
            <span className="font-poppins text-[9px] tracking-[5px] text-white/30 uppercase">
              DESIGN ART
            </span>
          </motion.div>

          {/* Progress bar */}
          <div className="w-48 h-[2px] bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-accent rounded-full"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>

          {/* Progress number */}
          <motion.p
            className="font-bebas text-4xl text-white/10 mt-6 tabular-nums"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {progress}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
