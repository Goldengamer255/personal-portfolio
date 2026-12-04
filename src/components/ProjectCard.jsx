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
        <img className="project-media" src={asset(image)} alt="" width="640" height="340" loading="lazy" />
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
