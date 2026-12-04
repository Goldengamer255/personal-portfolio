import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

// Squares in the empty margins either side of the page. They drift up more slowly
// than the content and wrap round to the bottom, so the sides are never bare.
// [position from the edge, starting height (% of screen), size, look, drift speed]
const squares = [
  ['left-[2%]', 14, 'size-6', 'outline', 0.18],
  ['left-[6%]', 33, 'size-2', 'solid', 0.32],
  ['left-[3%]', 52, 'size-3', 'solid', 0.12],
  ['left-[7%]', 70, 'size-8', 'outline', 0.25],
  ['left-[1.5%]', 88, 'size-4', 'outline', 0.4],
  ['right-[6%]', 8, 'size-3', 'solid', 0.28],
  ['right-[2%]', 27, 'size-7', 'outline', 0.14],
  ['right-[7%]', 63, 'size-2', 'solid', 0.38],
  ['right-[3%]', 80, 'size-5', 'outline', 0.22],
  ['right-[5%]', 95, 'size-3', 'solid', 0.16],
]
const looks = { outline: 'border-2 border-accent/45', solid: 'bg-accent/35' }

function Square({ side, start, size, look, speed, scrollY, still }) {
  // Position = start minus a fraction of the scroll, wrapped to stay between 0 and 100.
  const top = useTransform(scrollY, (scrolled) => {
    const moved = start - ((scrolled * speed) / window.innerHeight) * 100
    return `${((moved % 100) + 100) % 100}%`
  })
  const rotate = useTransform(scrollY, (scrolled) => scrolled * speed * 0.4)

  return (
    <motion.span
      className={`absolute ${side} ${size} ${looks[look]}`}
      style={still ? { top: `${start}%` } : { top, rotate }}
    />
  )
}

export default function SideSquares() {
  const { scrollY } = useScroll()
  const still = useReducedMotion()

  return (
    // Behind everything, and only on screens wide enough to have margins.
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden max-xl:hidden">
      {squares.map(([side, start, size, look, speed]) => (
        <Square key={`${side}-${start}`} {...{ side, start, size, look, speed, scrollY, still }} />
      ))}
    </div>
  )
}
