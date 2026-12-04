import { motion } from 'motion/react'
import { asset } from '../asset'
import SpotlightCard from './reactbits/SpotlightCard'

export default function ProjectCard({ project }) {
  const { title, image, description, tech, link, note } = project

  return (
    // Motion: "layout" slides cards to their new spot when the filter changes.
    <motion.article
      layout
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: 'spring', stiffness: 220, damping: 26 }}
      className="flex"
    >
      {/* React Bits: a light that follows the cursor across the card */}
      <SpotlightCard className="project-card w-full" spotlightColor="#86c98a" intensity={0.14}>
        <div className="project-media relative overflow-hidden">
          <img
            className="size-full object-cover transition-transform duration-500 [.project-card:hover_&]:scale-106 motion-reduce:transition-none"
            src={asset(image)}
            alt=""
            width="640"
            height="340"
            loading="lazy"
          />
          {/* A green block that wipes away to uncover the picture */}
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 origin-top bg-accent"
            initial={{ scaleY: 1 }}
            whileInView={{ scaleY: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
          />
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="tech-badges">
          {tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {link && (
          <div className="project-links">
            <a href={link.href} target="_blank" rel="noopener" className="project-link">
              {link.label}
            </a>
          </div>
        )}
        {note && <p className="coursework">{note}</p>}
      </SpotlightCard>
    </motion.article>
  )
}
