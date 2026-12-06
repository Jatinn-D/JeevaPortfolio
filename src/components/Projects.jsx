import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SplitText, FadeUp } from './AnimatedText'

// Inline SVG icons — no react-icons
const ArrowUpRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
  </svg>
)

const PlayIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5 3 19 12 5 21 5 3"/>
  </svg>
)

const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
)

// Adobe SVG logos compact
const PsLogo = () => (
  <svg viewBox="0 0 240 234" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
    <path fill="#001e36" d="M0 0h240v234H0z"/>
    <path fill="#31a8ff" d="M54 164.1V61.2c0-.7.3-1.1 1-1.1 1.7 0 3.3 0 5.6-.1 2.4-.1 4.9-.1 7.6-.2 2.7-.1 5.6-.1 8.7-.2 3.1-.1 6.1-.1 9.1-.1 8.4 0 15.3 1 20.9 3.1 5 1.8 9.5 4.7 13.1 8.5 3.1 3.3 5.5 7.3 7 11.6 1.4 4.2 2.2 8.6 2.2 13 0 8.5-2 15.4-5.9 20.8-3.9 5.4-9.4 9.4-15.7 11.5-6.5 2.2-13.7 3-21 2.7-2.2-.1-3.7-.1-4.5-.1v33.5c.1.8-.5 1.5-1.3 1.6H55.2c-.8 0-1.2-.4-1.2-1.1zM73.8 77.6v34.7c.7.1 1.4.1 2.2.1h7.2c3.9 0 7.8-.6 11.5-1.8 3.1-.9 5.9-2.8 8-5.3 2-2.4 3-5.7 3-9.8 0-3.5-.8-6.5-2.4-8.9-1.6-2.4-3.9-4.3-6.7-5.4-3.2-1.2-7.6-1.8-13-1.8-1.8 0-3.4 0-4.8.1l-5 .1z"/>
  </svg>
)
const AiLogo = () => (
  <svg viewBox="0 0 240 234" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
    <path fill="#330000" d="M0 0h240v234H0z"/>
    <path fill="#ff9a00" d="M96.4 140.3H62.7l-7.2 22.4c-.2.8-.9 1.3-1.7 1.2H36.5c-1 0-1.3-.5-1-1.5L63.7 74.3c.3-.9.6-1.9.9-3 .4-2.1.6-4.3.6-6.5-.1-.5.3-1 .8-1.1h24c.7 0 1.1.3 1.2.8l31.5 97.8c.3 1 0 1.5-.9 1.5H102c-.7.1-1.4-.4-1.6-1.1l-4-22.4zm-28.3-18h23.5c-.6-2-1.3-4.4-2.1-7-.8-2.6-1.6-5.4-2.4-8.3-.8-2.9-1.6-5.8-2.4-8.6-.8-2.8-1.5-5.5-2.1-8-.6-2.4-1.2-4.7-1.6-6.7h-.2c-.7 3.5-1.5 7-2.4 10.6-.9 3.7-1.9 7.4-2.8 11s-1.9 7-2.7 10.2c-.8 3.1-1.5 5.8-2 7.8H68.1z"/>
  </svg>
)
const SparkleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
)
const ChatGPTIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.28 9.67a5.47 5.47 0 0 0-.47-4.48 5.54 5.54 0 0 0-5.95-2.65A5.47 5.47 0 0 0 11.73 1a5.54 5.54 0 0 0-5.29 3.84 5.47 5.47 0 0 0-3.65 2.64 5.54 5.54 0 0 0 .68 6.5 5.47 5.47 0 0 0 .47 4.47 5.54 5.54 0 0 0 5.95 2.65A5.47 5.47 0 0 0 14 23a5.54 5.54 0 0 0 5.29-3.84 5.47 5.47 0 0 0 3.65-2.64 5.54 5.54 0 0 0-.66-6.85z" fill="#10a37f"/>
    <path d="M14 21.5a3.89 3.89 0 0 1-2.5-.9l.13-.07 4.17-2.41a.68.68 0 0 0 .34-.59v-5.89l1.76 1.02a.07.07 0 0 1 .04.05v4.88A3.93 3.93 0 0 1 14 21.5zM4.44 17.91a3.88 3.88 0 0 1-.46-2.63l.12.07 4.17 2.41a.68.68 0 0 0 .68 0l5.09-2.94v2.03a.07.07 0 0 1-.03.06L9.7 19.37a3.93 3.93 0 0 1-5.26-1.46zM3.44 8.5a3.88 3.88 0 0 1 2.03-1.7v4.96a.68.68 0 0 0 .34.59l5.09 2.94-1.76 1.02a.07.07 0 0 1-.07 0L4.76 13.8A3.93 3.93 0 0 1 3.44 8.5zm14.48 3.37-5.09-2.94 1.76-1.01a.07.07 0 0 1 .07 0l4.31 2.49a3.93 3.93 0 0 1-.61 7.1v-4.96a.68.68 0 0 0-.44-.68zm1.75-2.65-.12-.07-4.17-2.41a.68.68 0 0 0-.68 0L9.61 9.68V7.65a.07.07 0 0 1 .03-.06l4.31-2.49a3.93 3.93 0 0 1 5.72 4.12zm-11.01 3.62-1.76-1.01a.07.07 0 0 1-.04-.06V6.91a3.93 3.93 0 0 1 6.45-3.02l-.13.07-4.17 2.41a.68.68 0 0 0-.34.59l-.01 5.86zm.96-2.07 2.27-1.31 2.27 1.31v2.62l-2.27 1.31-2.27-1.31V11.77z" fill="white"/>
  </svg>
)

// MY LIST thumbnail data — user replaces with their own images
const myListThumbs = [
  { title: 'Balgam', image: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=120&q=80' },
  { title: 'The Death Invitation', image: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=120&q=80' },
  { title: 'Usvathi', image: 'https://images.unsplash.com/photo-1517346665566-37c5f16a1423?w=120&q=80' },
  { title: 'Poster 4', image: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=120&q=80' },
  { title: 'Poster 5', image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=120&q=80' },
]

// Product design collage images
const productImages = [
  { image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=300&q=80', size: 'normal' },
  { image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&q=80', size: 'normal' },
  { image: 'https://images.unsplash.com/photo-1619994403073-2cec844b8e63?w=300&q=80', size: 'normal' },
  { image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=300&q=80', size: 'normal' },
]

// GOOGLE DRIVE LINK — user replaces with their own
const DRIVE_LINK_MOVIE = 'https://drive.google.com'
const DRIVE_LINK_PRODUCT = 'https://drive.google.com'

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="projects" ref={ref} className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Label */}
        <FadeUp>
          <div className="flex items-center gap-4 mb-6">
            <div className="section-line"/>
            <span className="font-poppins text-xs tracking-[4px] uppercase text-accent">My Work</span>
          </div>
        </FadeUp>

        {/* Heading */}
        <div className="mb-16">
          <h2 className="font-bebas leading-none text-white" style={{ fontSize: 'clamp(48px, 7vw, 90px)' }}>
            <SplitText text="PROJECTS" stagger={0.05}/>
          </h2>
        </div>

        {/* Two project cards side by side */}
        <div className="grid md:grid-cols-2 gap-6 items-start">

          {/* ── MOVIE POSTER CARD ── */}
          <motion.div
            className="project-card group overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Main hero image — Netflix-style */}
            <div className="relative h-[280px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=700&q=80"
                alt="Yaazhi Movie Poster"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/40 to-transparent"/>

              {/* Small inset photo — top left like Netflix */}
              <div className="absolute top-3 left-3 w-12 h-14 rounded overflow-hidden border border-white/20 shadow-lg">
                <img src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=80&q=80" alt="Character" className="w-full h-full object-cover"/>
              </div>

              {/* Tag + Title over image */}
              <div className="absolute bottom-4 left-4">
                <p className="font-bebas text-xs tracking-widest text-accent mb-1">PITHTHU</p>
                <h3 className="font-bebas text-3xl text-white tracking-wide leading-none">YAAZHI</h3>
                <p className="font-poppins text-[10px] text-white/50 mt-1">A Malamiyam Original Film</p>
                <p className="font-poppins text-[10px] text-accent mt-0.5">96% Match</p>
              </div>

              {/* Hover arrow — links to Google Drive */}
              <a
                href={DRIVE_LINK_MOVIE}
                target="_blank"
                rel="noreferrer"
                className="absolute top-4 right-4 w-9 h-9 bg-accent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white"
                style={{ borderRadius: 0 }}
              >
                <ArrowUpRight/>
              </a>
            </div>

            {/* PLAY + MY LIST buttons */}
            <div className="px-4 pt-3 pb-3 flex items-center gap-2">
              <button className="btn-accent text-xs py-1.5 px-4 gap-1.5">
                <PlayIcon/> PLAY
              </button>
              <button className="btn-outline text-xs py-1.5 px-4 gap-1.5">
                <PlusIcon/> MY LIST
              </button>
            </div>

            {/* MY LIST thumbnails strip */}
            <div className="px-4 pb-2">
              <p className="font-poppins text-[10px] text-white/30 tracking-widest uppercase mb-2">MY LIST</p>
              <div className="flex gap-2 overflow-hidden">
                {myListThumbs.map((t, i) => (
                  <div key={i} className="relative flex-shrink-0 w-[68px] h-[44px] overflow-hidden rounded-sm">
                    <img src={t.image} alt={t.title} className="w-full h-full object-cover"/>
                    <div className="absolute inset-0 bg-black/20"/>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="px-4 py-4 border-t border-white/5">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-bebas text-xl text-white tracking-wide">MOVIE POSTER</h4>
                <span className="font-poppins text-[10px] text-accent border border-accent/30 px-2 py-0.5">Frontend</span>
              </div>
              <p className="font-poppins text-[11px] text-white/40 leading-relaxed mb-4">
                The goal was to create a visually striking poster that captures the mood and narrative of the film. I focused on high end photo manipulation, dramatic lighting, and custom typography to create a cinematic atmosphere.
              </p>
              {/* Tool logos */}
              <div className="flex items-center gap-2">
                <div className="rounded-lg overflow-hidden"><PsLogo/></div>
                <div className="rounded-lg overflow-hidden"><AiLogo/></div>
              </div>
            </div>
          </motion.div>

          {/* ── PRODUCT DESIGN CARD ── */}
          <motion.div
            className="project-card group overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Product image collage grid */}
            <div className="relative h-[280px] overflow-hidden">
              <div className="grid grid-cols-2 grid-rows-2 gap-1 w-full h-full">
                {productImages.map((img, i) => (
                  <div key={i} className="overflow-hidden relative">
                    <img
                      src={img.image}
                      alt={`Product ${i + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/60 to-transparent pointer-events-none"/>

              {/* Hover arrow */}
              <a
                href={DRIVE_LINK_PRODUCT}
                target="_blank"
                rel="noreferrer"
                className="absolute top-4 right-4 w-9 h-9 bg-accent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white"
                style={{ borderRadius: 0 }}
              >
                <ArrowUpRight/>
              </a>
            </div>

            {/* Description */}
            <div className="px-4 py-4">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-bebas text-xl text-white tracking-wide">PRODUCT DESIGN</h4>
                <span className="font-poppins text-[10px] text-accent border border-accent/30 px-2 py-0.5">Frontend</span>
              </div>
              <p className="font-poppins text-[11px] text-white/40 leading-relaxed mb-4">
                A curated collection of product packaging and visual identity projects. My goal is to create shelf-ready designs that not only catch the eye but also communicate the brand's story instantly. From concept sketches to print-ready files, I ensure every detail enhances the user experience.
              </p>
              {/* Tool logos */}
              <div className="flex items-center gap-2">
                <div className="rounded-lg overflow-hidden"><PsLogo/></div>
                <div className="rounded-lg overflow-hidden"><AiLogo/></div>
                <SparkleIcon/>
                <ChatGPTIcon/>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
