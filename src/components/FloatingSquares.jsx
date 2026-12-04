import { motion } from 'motion/react'

// The hero's floating pixel squares, reusable in any section with `relative` on it.
// Each one: [position classes, size class, a name from `looks`, seconds per loop]
const looks = {
  outline: 'border-2 border-accent/50',
  solid: 'bg-accent/40',
  // for green backgrounds
  darkOutline: 'border-2 border-main/50',
  darkSolid: 'bg-main/35',
}

export default function FloatingSquares({ squares }) {
  return squares.map(([position, size, look, seconds]) => (
    <motion.span
      key={position}
      aria-hidden="true"
      className={`pointer-events-none absolute -z-10 max-lg:hidden ${looks[look]} ${position} ${size}`}
      animate={{ y: [0, -18, 0], rotate: [0, 90, 180] }}
      transition={{ duration: seconds, repeat: Infinity, ease: 'easeInOut' }}
    />
  ))
}
