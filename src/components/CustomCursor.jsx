import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springX = useSpring(cursorX, { stiffness: 500, damping: 40 })
  const springY = useSpring(cursorY, { stiffness: 500, damping: 40 })

  const dotX = useSpring(cursorX, { stiffness: 900, damping: 50 })
  const dotY = useSpring(cursorY, { stiffness: 900, damping: 50 })

  const isHovering = useRef(false)
  const ringRef = useRef(null)

  useEffect(() => {
    const move = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
    }

    const enter = () => {
      isHovering.current = true
      if (ringRef.current) {
        ringRef.current.style.transform = 'translate(-50%, -50%) scale(1.8)'
        ringRef.current.style.borderColor = 'rgba(200, 242, 64, 0.8)'
        ringRef.current.style.background = 'rgba(200, 242, 64, 0.08)'
      }
    }

    const leave = () => {
      isHovering.current = false
      if (ringRef.current) {
        ringRef.current.style.transform = 'translate(-50%, -50%) scale(1)'
        ringRef.current.style.borderColor = 'rgba(200, 242, 64, 0.4)'
        ringRef.current.style.background = 'transparent'
      }
    }

    window.addEventListener('mousemove', move)
    document.querySelectorAll('a, button, .project-card, .gallery-item').forEach((el) => {
      el.addEventListener('mouseenter', enter)
      el.addEventListener('mouseleave', leave)
    })

    return () => {
      window.removeEventListener('mousemove', move)
    }
  }, [cursorX, cursorY])

  return (
    <>
      {/* Outer ring */}
      <motion.div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9997] rounded-full border border-accent/40 hidden lg:block"
        style={{
          width: 36,
          height: 36,
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          transition: 'border-color 0.3s, background 0.3s, transform 0.3s',
        }}
      />
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full bg-accent hidden lg:block"
        style={{
          width: 5,
          height: 5,
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </>
  )
}
