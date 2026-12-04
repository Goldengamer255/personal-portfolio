import { motion } from 'motion/react'

// Wrapper that slides an element in the first time you scroll to it.
// `from` is where it starts, for example { x: -60 } comes in from the left.
export default function Reveal({ as = 'div', from = { y: 48 }, delay = 0, children, ...props }) {
  const Tag = motion[as]

  return (
    <Tag
      initial={{ opacity: 0, ...from }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {children}
    </Tag>
  )
}
