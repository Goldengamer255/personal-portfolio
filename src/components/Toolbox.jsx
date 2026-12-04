import { skillGroups } from '../data/skills'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Toolbox() {
  return (
    <section id="skills" aria-labelledby="skills-h">
      <SectionHeading id="skills-h">Toolbox</SectionHeading>
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <Reveal key={group.title} className="skill-group">
            <h3>{group.title}</h3>
            <ul className={`tags ${group.variant ?? ''}`.trim()}>
              {group.tags.map((tag, i) => (
                // --i staggers the "power on" animation in the CSS
                <li key={tag} style={{ '--i': i }}>
                  {tag}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
