import { motion } from 'motion/react'
import VariableProximity from './reactbits/VariableProximity'

const rise = { hidden: { y: '110%' }, shown: { y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }

// The same big type as the hero: a small label, then a huge title that reacts to the cursor.
// `lines` is the title, one string per line. `onGreen` flips the colours for green backgrounds.
export default function SectionHeading({ id, label, lines, onGreen = false }) {
  return (
    <motion.div
      className="relative mb-14"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.5 }}
      transition={{ staggerChildren: 0.12 }}
    >
      <p className={`mb-3 flex items-center gap-2.5 text-sm font-bold ${onGreen ? 'text-main' : 'text-accent'}`}>
        <span aria-hidden="true" className="size-3 bg-current" />
        {label}
      </p>
      <h2
        id={id}
        className={`text-[clamp(2.6rem,9vw,7.5rem)] leading-[0.98] font-extrabold tracking-tighter ${onGreen ? 'text-main' : 'text-bright'}`}
      >
        {lines.map((line, i) => (
          // The outer span hides the line until the inner one slides up into it.
          <span key={line} className="block overflow-hidden pb-[0.08em]">
            <motion.span className="block" variants={rise}>
              <VariableProximity
                label={line}
                fromFontVariationSettings="'wght' 800"
                toFontVariationSettings="'wght' 900"
                radius={160}
                falloff="gaussian"
                // The last line gets the accent colour, like the hero's two tones
                fromColor={onGreen ? '#0c110e' : i === lines.length - 1 ? '#86c98a' : '#f3f6f1'}
                toColor={onGreen ? '#2f5a35' : i === lines.length - 1 ? '#f3f6f1' : '#86c98a'}
              />
            </motion.span>
          </span>
        ))}
      </h2>
    </motion.div>
  )
}
