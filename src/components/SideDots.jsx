import { useActiveSection } from '../hooks/useActiveSection'

const sections = [
  { id: 'about', label: 'Welcome' },
  { id: 'skills', label: 'Toolbox' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'beyond', label: 'Beyond code' },
  { id: 'contact', label: 'Contact' },
]
const ids = sections.map((section) => section.id)

// Dots down the right edge; the section you're reading shows its name.
export default function SideDots() {
  const active = useActiveSection(ids) ?? 'about'

  const onGreen = active === 'experience' // dark dots on the green band

  return (
    <nav aria-label="Sections" className="fixed top-1/2 right-6 z-40 block -translate-y-1/2 p-0 max-xl:hidden">
      {sections.map(({ id, label }) => (
        <a key={id} href={`#${id}`} aria-label={label} className="group flex items-center justify-end gap-3 py-1.5 no-underline">
          <span
            className={`text-xs font-bold transition-opacity group-hover:opacity-100 ${onGreen ? 'text-main' : 'text-bright'} ${active === id ? 'opacity-100' : 'opacity-0'}`}
          >
            {label}
          </span>
          <span className={`size-2 transition-all ${active === id ? `scale-150 ${onGreen ? 'bg-main' : 'bg-accent'}` : onGreen ? 'bg-main/40' : 'bg-dim/50'}`} />
        </a>
      ))}
    </nav>
  )
}
