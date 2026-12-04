import { skillGroups } from '../data/skills'
import FloatingSquares from './FloatingSquares'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

// How wide each tile is on large screens (out of 6 columns), by group title.
const widths = {
  Languages: 'lg:col-span-4',
  Web: 'lg:col-span-2',
  'Java and .NET': 'lg:col-span-4',
  Data: 'lg:col-span-2',
  'Testing and CI': 'lg:col-span-2',
  'Machine learning': 'lg:col-span-2',
  'Dev tools': 'lg:col-span-2',
  Concepts: 'lg:col-span-6',
}

const squares = [
  ['top-24 right-[8%]', 'size-8', 'outline', 10],
  ['top-52 right-[22%]', 'size-3', 'solid', 8],
  ['top-16 right-[34%]', 'size-4', 'outline', 12],
]

export default function Toolbox() {
  return (
    <section id="skills" aria-labelledby="skills-h" className="relative isolate">
      <FloatingSquares squares={squares} />
      <SectionHeading id="skills-h" label="What I build with" lines={['My', 'toolbox.']} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {skillGroups.map((group, i) => {
          const green = group.title === 'Languages' // one solid tile to lead the eye
          return (
            <Reveal key={group.title} delay={(i % 3) * 0.1} className={`flex ${widths[group.title] ?? 'lg:col-span-2'}`}>
              <div className={`tile w-full p-7 ${green ? 'bg-accent text-main' : 'bg-surface'}`}>
                <h3 className={`mb-5 text-2xl font-extrabold tracking-tight ${green ? 'text-main' : 'text-bright'}`}>
                  {group.title}
                </h3>
                <ul className="flex list-none flex-wrap gap-2">
                  {group.tags.map((tag) => (
                    <li
                      key={tag}
                      className={`px-3.5 py-1.5 text-[0.95rem] font-semibold transition-colors ${
                        green ? 'bg-main text-bright' : 'border border-accent/25 text-body hover:border-accent hover:bg-accent hover:text-main'
                      }`}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
