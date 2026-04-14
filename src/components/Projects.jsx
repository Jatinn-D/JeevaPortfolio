import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SplitText, FadeUp } from './AnimatedText'
import { FiArrowUpRight } from 'react-icons/fi'
import { TbBrandAdobeAfterEffect, TbBrandAdobeIllustrator, TbBrandAdobePhotoshop } from "react-icons/tb";

const projects = [
  {
    id: 1,
    title: 'MOVIE POSTER',
    category: 'Graphic Design',
    description:
      'The goal was to create a visually striking poster that captures the mood and narrative of the film. I focused on high end photo manipulation, dramatic lighting, and custom typography to create a cinematic atmosphere.',
    tools: [
      { icon: <TbBrandAdobePhotoshop size={14} />, name: 'Ps' },
      { icon: <TbBrandAdobeIllustrator size={14} />, name: 'Ai' },
      { icon: <TbBrandAdobeAfterEffect size={14} />, name: 'Ae' },
    ],
    tag: 'Frontend',
    color: '#c8f240',
    image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&q=80',
  },
  {
    id: 2,
    title: 'PRODUCT DESIGN',
    category: 'Brand Identity',
    description:
      'A curated collection of product packaging and visual identity projects. My goal is to create shelf-ready designs that not only catch the eye but also communicate the brand\'s story instantly.',
    tools: [
      { icon: <TbBrandAdobePhotoshop size={14} />, name: 'Ps' },
      { icon: <TbBrandAdobeIllustrator size={14} />, name: 'Ai' },
    ],
    tag: 'Frontend',
    color: '#c8f240',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=600&q=80',
  },
]

function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <motion.div
      ref={ref}
      className="project-card group"
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />

        {/* Tag */}
        <div className="absolute top-4 left-4">
          <span className="font-poppins text-[10px] tracking-[2px] uppercase text-accent border border-accent/40 px-3 py-1 rounded-full bg-dark/50 backdrop-blur-sm">
            {project.tag}
          </span>
        </div>

        {/* Arrow */}
        <motion.div
          className="absolute top-4 right-4 w-8 h-8 bg-accent rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          whileHover={{ scale: 1.1 }}
        >
          <FiArrowUpRight size={14} className="text-dark" />
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6">
        <span className="font-poppins text-xs text-accent/70 tracking-widest uppercase">
          {project.category}
        </span>
        <h3 className="font-bebas text-2xl text-white tracking-wide mt-1 mb-3">
          {project.title}
        </h3>
        <p className="font-poppins text-xs text-white/45 leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Tools */}
        <div className="flex items-center gap-2">
          <span className="font-poppins text-[10px] text-white/30 tracking-wider mr-1">Tools:</span>
          {project.tools.map((tool, i) => (
            <span
              key={i}
              className="flex items-center gap-1 px-2 py-1 rounded border border-white/10 text-white/50"
              style={{ fontSize: '11px' }}
            >
              {tool.icon}
              <span className="font-poppins text-[10px]">{tool.name}</span>
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <FadeUp>
          <div className="flex items-center gap-4 mb-6">
            <div className="section-line" />
            <span className="font-poppins text-xs tracking-[4px] uppercase text-accent">
              My Work
            </span>
          </div>
        </FadeUp>

        {/* Heading */}
        <div className="mb-16">
          <h2
            className="font-bebas leading-none text-white"
            style={{ fontSize: 'clamp(48px, 7vw, 90px)' }}
          >
            <SplitText text="PROJECTS" stagger={0.05} />
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <FadeUp delay={0.3}>
          <div className="mt-14 text-center">
            <p className="font-poppins text-sm text-white/40 mb-4">
              Want to see more of my work?
            </p>
            <a
              href="https://www.behance.net"
              target="_blank"
              rel="noreferrer"
              className="btn-outline inline-flex"
            >
              View on Behance
              <FiArrowUpRight size={16} />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
