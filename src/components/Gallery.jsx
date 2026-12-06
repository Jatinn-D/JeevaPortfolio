import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { SplitText, FadeUp } from './AnimatedText'

const ZoomInIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
  </svg>
)
const XIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
)

const galleryItems = [
  { id: 1, title: 'ரேகை (Rekai)', type: 'Movie Poster', aspect: 'tall', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80' },
  { id: 2, title: 'வேலன் (Velan)', type: 'Movie Poster', aspect: 'tall', image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=400&q=80' },
  { id: 3, title: 'SPY', type: 'Movie Poster', aspect: 'tall', image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&q=80' },
  { id: 4, title: 'SATTAMUM NEERIYUM', type: 'First Look', aspect: 'wide', image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=700&q=80' },
  { id: 5, title: 'The Writer', type: 'Character Poster', aspect: 'tall', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&q=80' },
  { id: 6, title: 'DEATH', type: 'Movie Poster', aspect: 'tall', image: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=400&q=80' },
  { id: 7, title: 'Animation Character', type: 'Character Design', aspect: 'tall', image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&q=80' },
  { id: 8, title: 'PIRITHU', type: 'Movie Poster', aspect: 'tall', image: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=400&q=80' },
]

function GalleryItem({ item, index, onClick }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <motion.div
      ref={ref}
      className={`gallery-item overflow-hidden cursor-pointer ${item.aspect === 'wide' ? 'md:col-span-2' : ''}`}
      style={{ height: item.aspect === 'wide' ? '220px' : '280px', borderRadius: 0 }}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onClick(item)}
      whileHover={{ scale: 1.02 }}
    >
      <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"/>
      <div className="overlay">
        <div className="flex flex-col items-center gap-2 text-center p-4">
          <ZoomInIcon/>
          <p className="font-bebas text-dark text-xl tracking-wider">{item.title}</p>
          <p className="font-poppins text-dark/70 text-xs tracking-wider">{item.type}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <section id="gallery" className="py-28 relative">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/4 rounded-full blur-[120px] pointer-events-none"/>

      <div className="max-w-7xl mx-auto px-6">
        <FadeUp>
          <div className="flex items-center gap-4 mb-6">
            <div className="section-line"/>
            <span className="font-poppins text-xs tracking-[4px] uppercase text-accent">Portfolio</span>
          </div>
        </FadeUp>

        <div className="mb-4">
          <h2 className="font-bebas leading-none text-white" style={{ fontSize: 'clamp(48px, 7vw, 90px)' }}>
            <SplitText text="MOVIE POSTER" stagger={0.04}/>
          </h2>
        </div>

        <FadeUp delay={0.2}>
          <p className="font-poppins text-sm text-white/40 max-w-xl mb-14">
            A collection of cinematic poster designs featuring photo manipulation, dramatic lighting, and custom Tamil and English typography.
          </p>
        </FadeUp>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {galleryItems.map((item, i) => (
            <GalleryItem key={item.id} item={item} index={i} onClick={setLightbox}/>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[9990] bg-black/95 backdrop-blur-md flex items-center justify-center p-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="relative max-w-2xl w-full"
              initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setLightbox(null)} className="absolute -top-12 right-0 text-white/50 hover:text-accent transition-colors"><XIcon/></button>
              <img src={lightbox.image.replace('w=400', 'w=800')} alt={lightbox.title} className="w-full" style={{ borderRadius: 0 }}/>
              <div className="mt-4 text-center">
                <p className="font-bebas text-xl text-white tracking-wider">{lightbox.title}</p>
                <p className="font-poppins text-xs text-white/40 mt-1">{lightbox.type}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
