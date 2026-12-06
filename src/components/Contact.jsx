import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { SplitText, FadeUp } from './AnimatedText'

// Inline SVG icons
const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
  </svg>
)
const MapPinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
)
const SendIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
  </svg>
)
const ArrowUpRight = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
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
  { icon: <InstagramIcon/>, label: 'Instagram', href: '#' },
  { icon: <YoutubeIcon/>, label: 'YouTube', href: '#' },
  { icon: <BehanceIcon/>, label: 'Behance', href: '#' },
  { icon: <LinkedInIcon/>, label: 'LinkedIn', href: '#' },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSent(true); setForm({ name: '', email: '', message: '' }) }, 1400)
  }

  return (
    <section id="contact" ref={ref} className="py-28 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent"/>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none"/>

      <div className="max-w-7xl mx-auto px-6">
        <FadeUp>
          <div className="flex items-center gap-4 mb-6">
            <div className="section-line"/>
            <span className="font-poppins text-xs tracking-[4px] uppercase text-accent">Get In Touch</span>
          </div>
        </FadeUp>

        <div className="mb-4">
          <h2 className="font-bebas leading-none text-white" style={{ fontSize: 'clamp(48px, 7vw, 90px)' }}>
            <SplitText text="CONTACT" stagger={0.05}/>
          </h2>
        </div>

        <FadeUp delay={0.1}>
          <p className="font-poppins text-sm text-white/40 italic mb-16 max-w-md">
            "You have the idea; I have the tools. Let's create magic."
          </p>
        </FadeUp>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left info */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <FadeUp delay={0.15}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 mt-1" style={{ borderRadius: 0 }}>
                  <MailIcon/>
                </div>
                <div>
                  <p className="font-poppins text-xs text-white/30 tracking-widest uppercase mb-1">Email</p>
                  <a href="mailto:jeeva@visionaryblend.com" className="font-poppins text-sm text-white/70 hover:text-accent transition-colors">
                    jeeva@visionaryblend.com
                  </a>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 mt-1" style={{ borderRadius: 0 }}>
                  <MapPinIcon/>
                </div>
                <div>
                  <p className="font-poppins text-xs text-white/30 tracking-widest uppercase mb-1">Location</p>
                  <p className="font-poppins text-sm text-white/70">Chennai, Tamil Nadu, India</p>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.25}><div className="w-full h-[1px] bg-white/5"/></FadeUp>

            <FadeUp delay={0.3}>
              <div>
                <p className="font-poppins text-xs text-white/30 tracking-widest uppercase mb-5">Follow Me On</p>
                <div className="flex flex-col gap-3">
                  {socials.map((s, i) => (
                    <motion.a key={i} href={s.href} className="flex items-center justify-between group" whileHover={{ x: 6 }} transition={{ duration: 0.25 }}>
                      <div className="flex items-center gap-3">
                        <span className="text-white/40 group-hover:text-accent transition-colors">{s.icon}</span>
                        <span className="font-poppins text-sm text-white/50 group-hover:text-white transition-colors">{s.label}</span>
                      </div>
                      <ArrowUpRight/>
                    </motion.a>
                  ))}
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.35}>
              <div className="mt-2 bg-accent p-6" style={{ borderRadius: 0 }}>
                <p className="font-bebas text-2xl text-dark leading-none mb-1">Open to Opportunities</p>
                <p className="font-poppins text-xs text-dark/60 mb-4">Available for freelance projects & collaborations</p>
                <a href="mailto:jeeva@visionaryblend.com" className="btn-accent inline-flex" style={{ background: '#0d0d0d', color: '#c8f240', fontSize: '11px', padding: '10px 20px' }}>
                  Contact Me <ArrowUpRight/>
                </a>
              </div>
            </FadeUp>
          </div>

          {/* Right — form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {sent ? (
              <motion.div className="h-full flex flex-col items-center justify-center text-center py-20" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
                <div className="w-16 h-16 bg-accent/15 border border-accent/40 flex items-center justify-center mb-6" style={{ borderRadius: 0 }}>
                  <SendIcon/>
                </div>
                <h3 className="font-bebas text-3xl text-white tracking-wider mb-2">Message Sent!</h3>
                <p className="font-poppins text-sm text-white/40">Thanks for reaching out. I'll get back to you soon.</p>
                <button onClick={() => setSent(false)} className="btn-outline mt-8">Send Another</button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-poppins text-xs text-white/30 tracking-widest uppercase block mb-2">Name</label>
                    <input type="text" name="name" required placeholder="Your Name" value={form.name} onChange={handleChange} className="form-input"/>
                  </div>
                  <div>
                    <label className="font-poppins text-xs text-white/30 tracking-widest uppercase block mb-2">Email</label>
                    <input type="email" name="email" required placeholder="your@email.com" value={form.email} onChange={handleChange} className="form-input"/>
                  </div>
                </div>
                <div>
                  <label className="font-poppins text-xs text-white/30 tracking-widest uppercase block mb-2">Message</label>
                  <textarea name="message" required rows={6} placeholder="Tell me about your project..." value={form.message} onChange={handleChange} className="form-input resize-none"/>
                </div>
                <motion.button type="submit" className="btn-accent self-start mt-2" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} disabled={loading}>
                  {loading ? (
                    <><motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="inline-block w-4 h-4 border-2 border-dark/30 border-t-dark rounded-full"/> Sending...</>
                  ) : (
                    <>Send Message <SendIcon/></>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
