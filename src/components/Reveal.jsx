import { useReveal } from '../hooks/useReveal'

// Wrapper that adds the scroll-in animation to whatever element you ask for.
export default function Reveal({ as: Tag = 'div', className = '', children, ...props }) {
  const [ref, revealClass] = useReveal()

  return (
    <Tag ref={ref} className={`${className} ${revealClass}`.trim()} {...props}>
      {children}
    </Tag>
  )
}
