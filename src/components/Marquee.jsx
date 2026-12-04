import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

const rows = [
  ['React', 'Java', 'Tailwind CSS', 'Spring Boot', 'Node.js', 'C#'],
  ['Python', 'MongoDB', 'ASP.NET Core', 'JavaScript', 'SQL', 'Git'],
]

function Row({ words, x, className }) {
  return (
    <motion.div className={`flex w-max items-center gap-8 whitespace-nowrap ${className}`} style={{ x }}>
      {/* Written three times so the row never runs out while it slides */}
      {[...words, ...words, ...words].map((text, i) => (
        <span key={i} className="flex items-center gap-8">
          {text}
          <span className="size-3 bg-accent" />
        </span>
      ))}
    </motion.div>
  )
}

// Two giant rows that slide in opposite directions as you scroll past.
export default function Marquee() {
  const ref = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const left = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const right = useTransform(scrollYProgress, [0, 1], ['-30%', '0%'])

  return (
    // Decoration only: the same skills are listed properly in the Toolbox below.
    <div
      ref={ref}
      aria-hidden="true"
      className="mx-[calc(50%-50vw)] overflow-hidden border-y border-white/8 py-6 text-[clamp(2.4rem,7vw,5.5rem)] leading-tight font-extrabold tracking-tight uppercase"
    >
      <Row words={rows[0]} x={still ? 0 : left} className="text-bright" />
      <Row words={rows[1]} x={still ? 0 : right} className="text-accent/45" />
    </div>
  )
}
