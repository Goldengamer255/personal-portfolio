import { motion } from 'motion/react'

const word = { hidden: { y: '110%' }, shown: { y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } } }

// A big heading whose words slide up one after another when you scroll to it.
export default function SectionHeading({ id, className = 'text-[clamp(2.4rem,6vw,4.2rem)]', children }) {
  return (
    <motion.h2
      id={id}
      aria-label={children}
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
      transition={{ staggerChildren: 0.09 }}
    >
      {children.split(' ').map((text, i) => (
        // The outer span hides the word until the inner one slides up into it.
        <span key={i} aria-hidden="true" className="mr-[0.24em] inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span className="inline-block" variants={word}>
            {text}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  )
}
