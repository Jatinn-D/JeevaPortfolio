import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { SplitText, FadeUp } from './AnimatedText'
import { FiArrowUpRight, FiMail, FiMapPin, FiSend } from 'react-icons/fi'
import { FiInstagram, FiYoutube } from 'react-icons/fi'
import { SiBehance } from 'react-icons/si'
import { TfiLinkedin } from "react-icons/tfi";

const socials = [
  { icon: <FiInstagram size={16} />, label: 'Instagram', href: '#' },
  { icon: <FiYoutube size={16} />, label: 'YouTube', href: '#' },
  { icon: <SiBehance size={16} />, label: 'Behance', href: '#' },
  { icon: <TfiLinkedin size={16} />, label: 'LinkedIn', href: '#' },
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
    setTimeout(() => {
      setLoading(false)
      setSent(true)
      setForm({ name: '', email: '', message: '' })
    }, 1400)
  }

  return (
    <section id="contact" ref={ref} className="py-28 relative overflow-hidden">
      {/* BG accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Label */}
        <FadeUp>
          <div className="flex items-center gap-4 mb-6">
            <div className="section-line" />
            <span className="font-poppins text-xs tracking-[4px] uppercase text-accent">
              Get In Touch
            </span>
          </div>
        </FadeUp>

        {/* Heading */}
        <div className="mb-4">
          <h2
            className="font-bebas leading-none text-white"
            style={{ fontSize: 'clamp(48px, 7vw, 90px)' }}
          >
            <SplitText text="CONTACT" stagger={0.05} />
          </h2>
        </div>

        <FadeUp delay={0.1}>
          <p className="font-poppins text-sm text-white/40 italic mb-16 max-w-md">
            "You have the idea; I have the tools. Let's create magic."
          </p>
        </FadeUp>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Left info panel */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <FadeUp delay={0.15}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <FiMail size={16} className="text-accent" />
                </div>
                <div>
                  <p className="font-poppins text-xs text-white/30 tracking-widest uppercase mb-1">Email</p>
                  <a
                    href="mailto:jeeva@visionaryblend.com"
                    className="font-poppins text-sm text-white/70 hover:text-accent transition-colors"
                  >
                    jeeva@visionaryblend.com
                  </a>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <FiMapPin size={16} className="text-accent" />
                </div>
                <div>
                  <p className="font-poppins text-xs text-white/30 tracking-widest uppercase mb-1">Location</p>
                  <p className="font-poppins text-sm text-white/70">Chennai, Tamil Nadu, India</p>
                </div>
              </div>
            </FadeUp>

            {/* Divider */}
            <FadeUp delay={0.25}>
              <div className="w-full h-[1px] bg-white/5" />
            </FadeUp>

            {/* Social links */}
            <FadeUp delay={0.3}>
              <div>
                <p className="font-poppins text-xs text-white/30 tracking-widest uppercase mb-5">
                  Follow Me On
                </p>
                <div className="flex flex-col gap-3">
                  {socials.map((s, i) => (
                    <motion.a
                      key={i}
                      href={s.href}
                      className="flex items-center justify-between group"
                      whileHover={{ x: 6 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-white/40 group-hover:text-accent transition-colors">
                          {s.icon}
                        </span>
                        <span className="font-poppins text-sm text-white/50 group-hover:text-white transition-colors">
                          {s.label}
                        </span>
                      </div>
                      <FiArrowUpRight
                        size={14}
                        className="text-white/20 group-hover:text-accent transition-colors"
                      />
                    </motion.a>
                  ))}
                </div>
              </div>
            </FadeUp>

            {/* Big accent CTA block matching design */}
            <FadeUp delay={0.35}>
              <div className="mt-4 rounded-2xl bg-accent p-6">
                <p className="font-bebas text-2xl text-dark leading-none mb-1">
                  Open to Opportunities
                </p>
                <p className="font-poppins text-xs text-dark/60 mb-4">
                  Available for freelance projects & collaborations
                </p>
                <a
                  href="mailto:jeeva@visionaryblend.com"
                  className="inline-flex items-center gap-2 bg-dark text-accent px-4 py-2 rounded-lg font-poppins text-xs font-bold tracking-wider uppercase"
                >
                  Contact Me
                  <FiArrowUpRight size={13} />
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
              <motion.div
                className="h-full flex flex-col items-center justify-center text-center py-20"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-16 h-16 rounded-full bg-accent/15 border border-accent/40 flex items-center justify-center mb-6">
                  <FiSend size={24} className="text-accent" />
                </div>
                <h3 className="font-bebas text-3xl text-white tracking-wider mb-2">
                  Message Sent!
                </h3>
                <p className="font-poppins text-sm text-white/40">
                  Thanks for reaching out. I'll get back to you soon.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-8 btn-outline text-sm"
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-poppins text-xs text-white/30 tracking-widest uppercase block mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your Name"
                      value={form.name}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="font-poppins text-xs text-white/30 tracking-widest uppercase block mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={handleChange}
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-poppins text-xs text-white/30 tracking-widest uppercase block mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    placeholder="Tell me about your project..."
                    value={form.message}
                    onChange={handleChange}
                    className="form-input resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  className="btn-accent self-start mt-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="inline-block w-4 h-4 border-2 border-dark/30 border-t-dark rounded-full"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <FiSend size={15} />
                    </>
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
