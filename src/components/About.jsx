import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SplitText, FadeUp } from './AnimatedText'

// Inline SVG download icon
const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
)

// Inline SVG social icons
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

// Real Adobe-accurate skill logos as SVG
const skills = [
  {
    name: 'Photoshop',
    abbr: 'Ps',
    bg: '#001e36',
    border: '#31a8ff40',
    textColor: '#31a8ff',
    logo: (
      <svg viewBox="0 0 240 234" width="28" height="28" xmlns="http://www.w3.org/2000/svg">
        <path fill="#001e36" d="M0 0h240v234H0z"/>
        <path fill="#31a8ff" d="M54 164.1V61.2c0-.7.3-1.1 1-1.1 1.7 0 3.3 0 5.6-.1 2.4-.1 4.9-.1 7.6-.2 2.7-.1 5.6-.1 8.7-.2 3.1-.1 6.1-.1 9.1-.1 8.4 0 15.3 1 20.9 3.1 5 1.8 9.5 4.7 13.1 8.5 3.1 3.3 5.5 7.3 7 11.6 1.4 4.2 2.2 8.6 2.2 13 0 8.5-2 15.4-5.9 20.8-3.9 5.4-9.4 9.4-15.7 11.5-6.5 2.2-13.7 3-21 2.7-2.2-.1-3.7-.1-4.5-.1v33.5c.1.8-.5 1.5-1.3 1.6H55.2c-.8 0-1.2-.4-1.2-1.1zm19.8-86.5v34.7c.7.1 1.4.1 2.2.1h7.2c3.9 0 7.8-.6 11.5-1.8 3.1-.9 5.9-2.8 8-5.3 2-2.4 3-5.7 3-9.8 0-3.5-.8-6.5-2.4-8.9-1.6-2.4-3.9-4.3-6.7-5.4-3.2-1.2-7.6-1.8-13-1.8-1.8 0-3.4 0-4.8.1l-5 .1z"/>
        <path fill="#31a8ff" d="M172.9 105.7c-3.1-1.6-6.4-2.8-9.8-3.6-3.7-.9-7.5-1.4-11.3-1.4-2.2-.1-4.5.2-6.6.8-1.5.4-2.8 1.2-3.6 2.4-.7.9-1 2.1-1 3.2 0 1.1.4 2.2 1.1 3.1 1 1.2 2.2 2.2 3.6 3 2 1.2 4.1 2.2 6.3 3.1 5.8 2 11.3 4.8 16.3 8.4 3.4 2.5 6.1 5.8 7.9 9.6 1.5 3.6 2.3 7.5 2.2 11.4.1 5.4-1.4 10.7-4.4 15.2-3.1 4.5-7.5 8-12.6 10-5.6 2.3-12.3 3.4-20.2 3.4-5.1 0-10.2-.5-15.2-1.5-4.1-.8-8.1-2-11.9-3.7-.7-.3-1.1-.9-1.1-1.7v-17.3c0-.4.2-.8.5-1 .3-.2.8-.2 1.1 0 4.3 2.4 8.9 4.2 13.7 5.3 4.3 1.1 8.7 1.7 13.1 1.7 4.1 0 7.1-.5 9-1.6 1.8-.9 3-2.8 3-4.9.1-1.5-.6-3-1.8-3.9-1.7-1.4-3.6-2.6-5.7-3.5-2.8-1.2-6.2-2.6-10.2-4.1-5.3-1.8-10.2-4.5-14.5-8-3.3-2.7-5.9-6.1-7.7-9.9-1.6-3.7-2.4-7.7-2.4-11.7-.1-5.1 1.4-10.2 4.3-14.4 3-4.4 7.3-7.8 12.3-9.8 5.3-2.3 11.7-3.5 19.3-3.5 4.7 0 9.4.4 14 1.2 3.5.6 7 1.6 10.2 3 .4.1.7.5.9.9.1.4.2.7.2 1.1v16.3c0 .4-.2.8-.5 1.1-.6.1-1 0-1.5-.2z"/>
      </svg>
    ),
  },
  {
    name: 'Illustrator',
    abbr: 'Ai',
    bg: '#1a0a00',
    border: '#ff9a0040',
    textColor: '#ff9a00',
    logo: (
      <svg viewBox="0 0 240 234" width="28" height="28" xmlns="http://www.w3.org/2000/svg">
        <path fill="#330000" d="M0 0h240v234H0z"/>
        <path fill="#ff9a00" d="M96.4 140.3H62.7l-7.2 22.4c-.2.8-.9 1.3-1.7 1.2H36.5c-1 0-1.3-.5-1-1.5L63.7 74.3c.3-.9.6-1.9.9-3 .4-2.1.6-4.3.6-6.5-.1-.5.3-1 .8-1.1h24c.7 0 1.1.3 1.2.8l31.5 97.8c.3 1 0 1.5-.9 1.5H102c-.7.1-1.4-.4-1.6-1.1l-4-22.4zm-28.3-18h23.5c-.6-2-1.3-4.4-2.1-7-.8-2.6-1.6-5.4-2.4-8.3-.8-2.9-1.6-5.8-2.4-8.6-.8-2.8-1.5-5.5-2.1-8-.6-2.4-1.2-4.7-1.6-6.7h-.2c-.7 3.5-1.5 7-2.4 10.6-.9 3.7-1.9 7.4-2.8 11s-1.9 7-2.7 10.2c-.8 3.1-1.5 5.8-2 7.8h-.8zM168.1 166.1c-7.1.1-14.2-1.7-20.4-5.3-5.9-3.4-10.7-8.4-13.8-14.5-3.3-6.4-4.9-14-4.9-22.8-.1-8.8 1.7-16.5 5.3-23.2 3.5-6.6 8.7-12 15.1-15.8 6.5-3.8 14.2-5.8 23.3-5.8.8 0 1.8 0 3 .1 1.2.1 2.5.2 3.8.3V50c0-.8.4-1.2 1.1-1.2H198c.7 0 1.1.4 1.1 1.2v104.3c0 1.3.1 2.8.2 4.3.2 1.5.3 2.9.4 4.2 0 .6-.3 1.2-.9 1.4-4.7 2-9.7 3.4-14.8 4.3-5.2.9-10.5 1.4-15.9 1.4zm12.2-16.9v-52c-1-.3-2-.5-3-.6-1.2-.1-2.4-.2-3.5-.2-4.3 0-8.5 1-12.2 3-3.6 2-6.6 5-8.7 8.7-2.2 3.8-3.3 8.7-3.3 14.4 0 3.9.5 7.7 1.5 11.4.9 3.3 2.4 6.3 4.5 8.9 2 2.4 4.5 4.3 7.3 5.5 3.1 1.3 6.4 2 9.7 1.9 1.4 0 2.8-.1 4.1-.4 1.2-.2 2.4-.6 3.6-1v.4z"/>
      </svg>
    ),
  },
  {
    name: 'After Effects',
    abbr: 'AE',
    bg: '#0d0832',
    border: '#9999ff40',
    textColor: '#9999ff',
    logo: (
      <svg viewBox="0 0 240 234" width="28" height="28" xmlns="http://www.w3.org/2000/svg">
        <path fill="#0d0832" d="M0 0h240v234H0z"/>
        <path fill="#9999ff" d="M60.1 161.8H41.7c-.9 0-1.3-.4-1-1.4l27.2-87.8c.3-1 .7-2 1-3.1.4-2 .6-4.1.6-6.2-.1-.5.3-.9.8-1h22.7c.7 0 1 .2 1.1.7l29.8 97.5c.3.9 0 1.4-.9 1.4H104c-.7.1-1.3-.4-1.5-1.1l-6.7-23.4H68.3l-6.7 23.4c-.2.6-.8 1-1.5 1zm23.4-42.6H99c-.6-2.1-1.3-4.6-2.1-7.3-.8-2.8-1.6-5.7-2.5-8.7s-1.8-6-2.6-9c-.8-3-1.6-5.7-2.3-8.3-.7-2.6-1.3-4.9-1.8-6.8h-.2c-.7 3.5-1.5 7.1-2.4 10.8-.9 3.8-1.9 7.5-2.8 11.2-.9 3.7-1.8 7.2-2.7 10.4l-2.1 7.7H83.5zM197 113.6c0 .8-.4 1.2-1.3 1.2h-42.2c0 4 .6 7.8 1.9 11.5 1.1 3.1 2.9 5.9 5.3 8.2 2.3 2.2 5 3.8 8 4.8 3.3 1.1 6.8 1.6 10.3 1.6 3.9 0 7.8-.5 11.5-1.4 3.1-.7 6.1-1.9 8.9-3.4.5-.3 1-.1 1 .6v17c0 .4-.1.8-.4 1.1-3.1 1.6-6.4 2.9-9.8 3.7-4.5 1-9.1 1.5-13.8 1.5-7.5 0-14-1.3-19.6-4-5.5-2.6-10.3-6.5-13.9-11.4-3.6-4.9-6.2-10.6-7.7-17.1-1.6-7-2.4-14.2-2.3-21.4 0-7.8 1-14.8 3-21.2 1.9-6 4.9-11.6 9-16.4 3.8-4.4 8.5-7.9 13.8-10.1 5.4-2.3 11.2-3.4 17.1-3.4 5.9-.1 11.8 1.1 17.2 3.5 4.6 2.1 8.7 5.3 11.8 9.3 3.1 4.1 5.4 8.8 6.7 13.8 1.4 5.6 2.1 11.4 2 17.2l.5 15.3zm-21.1-13.1c.1-3.1-.4-6.2-1.3-9.1-.8-2.5-2.1-4.8-3.8-6.8-1.6-1.8-3.6-3.2-5.9-4.1-2.4-.9-4.9-1.4-7.5-1.4-2.9 0-5.7.6-8.3 1.7-2.4 1.1-4.6 2.7-6.3 4.7-1.8 2.1-3.3 4.5-4.2 7.1-1 2.6-1.7 5.3-2.1 8.1h39.4v-.2z"/>
      </svg>
    ),
  },
  {
    name: 'Premiere Pro',
    abbr: 'Pr',
    bg: '#0a0033',
    border: '#9999ff40',
    textColor: '#a89bff',
    logo: (
      <svg viewBox="0 0 240 234" width="28" height="28" xmlns="http://www.w3.org/2000/svg">
        <path fill="#0a0033" d="M0 0h240v234H0z"/>
        <path fill="#a89bff" d="M50.5 162.8V61.3c0-.7.3-1.1 1-1.1 1.7 0 3.2 0 5.5-.1 2.3-.1 4.8-.1 7.5-.2 2.7-.1 5.5-.1 8.6-.2 3.1-.1 6-.1 8.9-.1 8.1 0 14.9 1 20.4 3 5 1.8 9.3 4.6 12.8 8.3 3 3.2 5.4 7.1 6.8 11.3 1.4 4.1 2.1 8.4 2.1 12.7 0 8.3-1.9 15-5.8 20.3-3.9 5.2-9.1 9.2-15.3 11.2-6.4 2.1-13.4 2.9-20.5 2.6-2.2-.1-3.6-.1-4.4-.1v33.7c.1.8-.5 1.5-1.3 1.6H51.8c-.9 0-1.3-.5-1.3-1.4zm19.4-84.8v33.9c.7.1 1.4.1 2.2.1h7c3.8 0 7.6-.6 11.2-1.8 3-.9 5.8-2.7 7.8-5.2 2-2.4 2.9-5.6 2.9-9.6 0-3.4-.8-6.3-2.3-8.7-1.6-2.4-3.8-4.2-6.5-5.3-3.1-1.2-7.4-1.7-12.7-1.7-1.8 0-3.3 0-4.7.1l-4.9.2zM157 87.5c-1.4-.6-2.8-1.1-4.3-1.5-2-.5-4-.8-6-.8-1 0-2 .1-3 .3-.9.2-1.7.5-2.4 1-.6.5-1 1.1-1 2 0 .9.4 1.7 1 2.4.8 1 1.8 1.8 3 2.5 1.5.9 3.4 1.8 5.4 2.7 4.3 1.7 8.4 4 12.1 6.9 2.8 2.2 5 5 6.4 8.2 1.2 3.2 1.8 6.6 1.8 10-.1 4.8-1.4 9.4-3.9 13.4-2.7 4.1-6.6 7.2-11.2 8.9-4.9 2-10.9 3-17.8 3-4.5 0-9-.4-13.5-1.3-3.6-.7-7.1-1.8-10.4-3.3-.7-.3-.9-.8-.9-1.5v-15.8c0-.4.1-.7.4-.9.3-.2.7-.1 1 .1 3.7 2.1 7.6 3.6 11.8 4.6 3.8.9 7.7 1.4 11.6 1.4 3.7 0 6.3-.5 7.9-1.4.8-.4 1.5-1.1 2-2 .4-.8.6-1.8.6-2.7 0-1.2-.5-2.3-1.4-3.1-1.3-1.2-2.9-2.1-4.6-2.8-2.4-1.1-5.3-2.3-8.8-3.7-4.6-1.7-8.8-4.2-12.6-7.3-2.8-2.5-5-5.6-6.4-9-1.2-3.2-1.8-6.6-1.8-10 0-4.6 1.3-9.1 3.8-13 2.7-4.1 6.5-7.2 11-9 4.7-2.1 10.4-3.2 17.1-3.2 4.2 0 8.3.3 12.4 1 3.1.5 6.1 1.4 9 2.6.3.1.6.4.8.7.1.3.1.6.1.9v14.9c0 .4-.2.7-.5 1-.5.3-.9.2-1.4 0z"/>
      </svg>
    ),
  },
  {
    name: 'InDesign',
    abbr: 'Id',
    bg: '#1c001e',
    border: '#ff336640',
    textColor: '#ff3366',
    logo: (
      <svg viewBox="0 0 240 234" width="28" height="28" xmlns="http://www.w3.org/2000/svg">
        <path fill="#1c001e" d="M0 0h240v234H0z"/>
        <path fill="#ff3366" d="M74.5 162.3H55.8c-.7 0-1.1-.4-1.1-1.1V63c0-.7.4-1.1 1.1-1.1H74.5c.7 0 1.1.4 1.1 1.1v98.2c0 .7-.4 1.1-1.1 1.1zM130.2 164c-6.7.1-13.3-1.6-19.2-4.9-5.6-3.2-10.1-7.9-13-13.6-3.1-6-4.6-13.2-4.6-21.5-.1-8.3 1.6-15.6 5-21.9 3.3-6.2 8.2-11.3 14.3-14.9 6.1-3.6 13.4-5.4 22-5.4.7 0 1.7 0 2.8.1 1.1.1 2.3.2 3.6.3V50c0-.8.4-1.2 1.1-1.2h19.1c.7 0 1.1.4 1.1 1.2v104.3c0 1.3.1 2.8.2 4.3.2 1.5.3 2.9.3 4.1 0 .6-.3 1.2-.8 1.4-4.5 1.9-9.2 3.2-14 4.1-4.9.9-9.9 1.4-14.9 1.3v.5zm11.5-15.9v-49.2c-.9-.3-1.9-.5-2.8-.6-1.1-.1-2.2-.2-3.3-.2-4.1 0-8.1 1-11.5 2.8-3.4 1.9-6.2 4.7-8.2 8.2-2.1 3.6-3.1 8.2-3.1 13.6 0 3.7.4 7.3 1.4 10.8.8 3.1 2.3 5.9 4.2 8.4 1.9 2.3 4.2 4 6.9 5.2 2.9 1.2 6 1.8 9.2 1.8 1.4 0 2.6-.1 3.9-.4 1.2-.2 2.3-.5 3.3-1v.6z"/>
      </svg>
    ),
  },
]

// Photo — moved here from Hero
const PHOTO_URL = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80'

export default function About() {
  const sectionRef = useRef(null)

  return (
    <section id="about" ref={sectionRef} className="py-28 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-accent/4 rounded-full blur-[100px] pointer-events-none"/>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <FadeUp>
          <div className="flex items-center gap-4 mb-16">
            <div className="section-line"/>
            <span className="font-poppins text-xs tracking-[4px] uppercase text-accent">About Me</span>
          </div>
        </FadeUp>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* LEFT — photo + bio */}
          <div>
            {/* Photo */}
            <FadeUp delay={0.1}>
              <div className="relative mb-10">
                <div className="relative w-full max-w-sm overflow-hidden rounded-2xl">
                  <img
                    src={PHOTO_URL}
                    alt="Jeevanantham - Graphic Designer"
                    className="w-full h-[420px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent"/>
                </div>
                {/* Floating badge */}
                <motion.div
                  className="absolute -bottom-4 -right-4 bg-accent px-5 py-3 rounded-xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <p className="font-bebas text-xl text-dark leading-none">AVAILABLE FOR WORK</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="w-2 h-2 rounded-full bg-dark animate-pulse"/>
                    <p className="font-poppins text-[10px] text-dark/70 tracking-wider">Freelance</p>
                  </div>
                </motion.div>
              </div>
            </FadeUp>

            {/* Heading */}
            <div className="mb-6">
              <h2 className="font-bebas leading-none text-white" style={{ fontSize: 'clamp(48px, 6vw, 80px)' }}>
                <SplitText text="ABOUT" delay={0} stagger={0.05}/>
              </h2>
            </div>

            <FadeUp delay={0.2}>
              <p className="font-poppins text-sm leading-[1.9] text-white/55 mb-4">
                Hi, I'm <span className="text-accent font-semibold">Jeevanantham!</span> I am a Graphic Designer based in Chennai with a passion for visual storytelling. With a background in animation production from my time at <span className="text-white/80">Triland Animation Studio</span> and a diverse freelance portfolio, I love turning complex ideas into clean, impactful designs.
              </p>
            </FadeUp>

            <FadeUp delay={0.3}>
              <p className="font-poppins text-sm leading-[1.9] text-white/55 mb-8">
                I am currently finishing my degree at <span className="text-white/80">SRM Ramapuram</span> and am always looking for the next creative challenge to bring brands to life.
              </p>
            </FadeUp>

            {/* Download Resume */}
            <FadeUp delay={0.4}>
              <a href="#" className="btn-accent inline-flex w-fit">
                Download Resume
                <DownloadIcon/>
              </a>
            </FadeUp>

            {/* Socials */}
            <FadeUp delay={0.5}>
              <div className="flex items-center gap-3 mt-8">
                <span className="font-poppins text-xs text-white/30 tracking-widest uppercase mr-2">Follow me on</span>
                {[
                  { icon: <InstagramIcon/>, href: '#', label: 'Instagram' },
                  { icon: <YoutubeIcon/>, href: '#', label: 'YouTube' },
                  { icon: <BehanceIcon/>, href: '#', label: 'Behance' },
                  { icon: <LinkedInIcon/>, href: '#', label: 'LinkedIn' },
                ].map((s, i) => (
                  <a key={i} href={s.href} aria-label={s.label} className="social-icon">{s.icon}</a>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* RIGHT — skills */}
          <div>
            <FadeUp delay={0.1}>
              <h3 className="font-bebas text-4xl text-white tracking-wider mb-10">
                <SplitText text="SKILLS" stagger={0.06}/>
              </h3>
            </FadeUp>

            {/* Adobe app icons */}
            <div className="grid grid-cols-5 gap-4 mb-10">
              {skills.map((skill, i) => (
                <SkillTile key={skill.name} skill={skill} delay={i * 0.08}/>
              ))}
            </div>

            {/* Extra skill tags */}
            <FadeUp delay={0.4}>
              <div>
                <p className="font-poppins text-xs text-white/25 tracking-widest uppercase mb-5">Other Skills</p>
                <div className="flex flex-wrap gap-2">
                  {['Photo Manipulation', 'Typography', 'Brand Identity', 'Visual Storytelling', 'Print Design', 'UI Mockups', 'Motion Graphics', 'Color Grading'].map((tag, i) => (
                    <span key={i} className="skill-badge">{tag}</span>
                  ))}
                </div>
              </div>
            </FadeUp>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12">
              {[
                { num: '3+', label: 'Years Experience' },
                { num: '50+', label: 'Projects Done' },
                { num: '30+', label: 'Happy Clients' },
              ].map((stat, i) => (
                <FadeUp key={i} delay={0.2 + i * 0.1}>
                  <div className="border border-white/8 rounded-xl p-5 text-center">
                    <p className="font-bebas text-4xl text-accent leading-none">{stat.num}</p>
                    <p className="font-poppins text-[11px] text-white/35 tracking-wider mt-1">{stat.label}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SkillTile({ skill, delay }) {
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
        className="w-14 h-14 rounded-xl flex items-center justify-center"
        style={{
          background: skill.bg,
          border: `1px solid ${skill.border}`,
        }}
      >
        {skill.logo}
      </div>
      <span className="font-poppins text-[10px] text-white/40 tracking-wide text-center leading-tight">
        {skill.name}
      </span>
    </motion.div>
  )
}
