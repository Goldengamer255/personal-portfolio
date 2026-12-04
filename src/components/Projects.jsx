import { AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { filters, projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import SectionHeading from './SectionHeading'

export default function Projects() {
  // State: which filter chip is selected. Changing it re-renders this section.
  const [filter, setFilter] = useState('starred')
  const matches = (project) => filter === 'all' || project.tags.includes(filter)

  return (
    <section id="projects" aria-labelledby="projects-h">
      <SectionHeading id="projects-h">Featured Work</SectionHeading>
      <p className="section-note">
        Personal and university projects. Coursework code stays private to respect academic integrity, so I'm happy to walk through any of it in an interview.
      </p>

      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className="chip"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="project-grid relative">
        {/* AnimatePresence lets removed cards animate out before they disappear */}
        <AnimatePresence mode="popLayout">
          {projects.filter(matches).map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </AnimatePresence>
      </div>
      {!projects.some(matches) && <p className="empty">No projects in this category yet.</p>}
    </section>
  )
}
