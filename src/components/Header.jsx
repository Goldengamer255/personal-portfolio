import { motion, useScroll } from 'motion/react'
import { useActiveSection } from '../hooks/useActiveSection'

const links = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'beyond', label: 'Beyond code', optional: true },
  { id: 'contact', label: 'Contact' },
]
const ids = links.map((link) => link.id)

export default function Header() {
  const active = useActiveSection(ids) ?? 'about'
  const { scrollYProgress } = useScroll() // 0 at the top of the page, 1 at the bottom

  return (
    // Stays at the top while you scroll, stretched over the body's side padding.
    <header className="sticky top-0 z-50 -mx-5 border-b border-white/8 bg-main/85 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-18 max-w-[1200px] items-center justify-between gap-4 px-5 max-sm:h-auto max-sm:flex-col max-sm:items-start max-sm:gap-2 max-sm:py-3"
      >
        <a href="#about" className="group flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-bright no-underline">
          <span aria-hidden="true" className="size-3 bg-accent transition-transform duration-300 group-hover:rotate-45" />
          <span>
            Tanush<span className="text-accent">.dev</span>
          </span>
        </a>

        <ul className="flex list-none items-center gap-1">
          {links.map(({ id, label, optional }) => (
            <li key={id} className={optional ? 'max-sm:hidden' : undefined}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`relative block px-3.5 py-2 text-[0.92rem] font-semibold no-underline transition-colors max-sm:px-2.5 max-sm:py-1.5 ${
                  active === id ? 'text-main' : 'text-body hover:bg-white/6 hover:text-bright'
                }`}
              >
                {/* Motion: elements sharing a layoutId slide from one place to the next */}
                {active === id && (
                  <motion.span
                    layoutId="nav-block"
                    aria-hidden="true"
                    className="absolute inset-0 bg-accent"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Reading progress along the bottom of the bar */}
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  )
}
