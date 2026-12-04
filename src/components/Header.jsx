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
  const active = useActiveSection(ids)

  return (
    <header>
      <nav aria-label="Main">
        <a className="logo" href="#about">
          Tanush<span>.dev</span>
        </a>

        <ul>
          {links.map((link) => (
            <li key={link.id} className={link.optional ? 'nav-optional' : undefined}>
              <a href={`#${link.id}`} aria-current={active === link.id ? 'true' : undefined}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
