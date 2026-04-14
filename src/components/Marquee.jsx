import { motion } from 'framer-motion'

const items = [
  'GRAPHIC DESIGN',
  '★',
  'PHOTO MANIPULATION',
  '★',
  'BRAND IDENTITY',
  '★',
  'TYPOGRAPHY',
  '★',
  'MOTION GRAPHICS',
  '★',
  'VISUAL STORYTELLING',
  '★',
]

export default function Marquee({ inverted = false }) {
  const repeated = [...items, ...items]

  return (
    <div
      className={`w-full overflow-hidden py-4 border-y ${
        inverted
          ? 'bg-accent border-accent'
          : 'bg-transparent border-white/5'
      }`}
    >
      <div className="flex whitespace-nowrap">
        <motion.div
          className="flex gap-8 items-center"
          animate={{ x: inverted ? ['0%', '50%'] : ['0%', '-50%'] }}
          transition={{
            duration: 18,
            ease: 'linear',
            repeat: Infinity,
          }}
        >
          {repeated.map((item, i) => (
            <span
              key={i}
              className={`font-bebas text-sm tracking-[3px] ${
                inverted ? 'text-dark' : 'text-white/20'
              }`}
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
