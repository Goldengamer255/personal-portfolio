import { motion } from 'motion/react'
import { asset } from '../asset'
import VariableProximity from './reactbits/VariableProximity'

// The parent starts its children one after another ("stagger").
const stagger = { show: { transition: { staggerChildren: 0.18, delayChildren: 0.2 } } }
const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

// Floating pixel squares: position, size, look and how long one loop takes.
const outline = 'border-2 border-accent/50'
const solid = 'bg-accent/40'
const squares = [
  { position: 'top-[10%] left-[38%]', size: 'size-3', style: outline, seconds: 11 },
  { position: 'top-[22%] left-[31%]', size: 'size-6', style: outline, seconds: 9, desktopOnly: true },
  { position: 'top-[7%] right-[31%]', size: 'size-4', style: solid, seconds: 8, desktopOnly: true },
  { position: 'top-[16%] right-[14%]', size: 'size-8', style: outline, seconds: 10 },
  { position: 'top-[33%] right-[27%]', size: 'size-2', style: solid, seconds: 6 },
  { position: 'top-[29%] right-[7%]', size: 'size-3', style: outline, seconds: 12, desktopOnly: true },
  { position: 'top-[47%] left-[22%]', size: 'size-3', style: solid, seconds: 7, desktopOnly: true },
  { position: 'top-[62%] left-[9%]', size: 'size-7', style: outline, seconds: 13, desktopOnly: true },
  { position: 'bottom-[12%] left-[19%]', size: 'size-4', style: outline, seconds: 9, desktopOnly: true },
  { position: 'bottom-[26%] left-[31%]', size: 'size-2', style: solid, seconds: 8, desktopOnly: true },
  { position: 'top-[50%] left-[63%]', size: 'size-5', style: outline, seconds: 10 },
  { position: 'bottom-[7%] left-[62%]', size: 'size-3', style: solid, seconds: 7, desktopOnly: true },
  { position: 'top-[58%] right-[5%]', size: 'size-2', style: solid, seconds: 9, desktopOnly: true },
  { position: 'bottom-[28%] left-[4%]', size: 'size-2', style: solid, seconds: 11 },
]

// Still blocks behind the photo, so it sits in the pixel theme instead of on top of it.
const blocks = [
  'bottom-0 -left-8 -right-8 h-[28%] bg-[#1b2b1f]',
  // a small pixel staircase on top of the panel
  'bottom-[28%] -left-8 size-12 bg-[#1b2b1f]',
  'bottom-[28%] left-4 size-12 bg-[#1b2b1f]',
  'bottom-[calc(28%+3rem)] -left-8 size-12 bg-[#1b2b1f]',
  'bottom-[28%] -right-8 size-12 bg-[#1b2b1f]',
  'bottom-[calc(28%+6rem)] -right-20 size-12 bg-[#1b2b1f]',
  'bottom-[58%] -left-20 size-6 bg-accent/30',
  'bottom-[12%] -left-14 size-6 bg-accent/30',
]

const sideLink = 'text-dim no-underline transition-colors hover:text-accent'

export default function Hero() {
  return (
    // The margin trick makes the hero full width even though <main> is narrow.
    <section
      id="about"
      className="relative mx-[calc(50%-50vw)] flex flex-col overflow-hidden py-0 lg:h-[calc(100svh-4.5rem)] lg:min-h-[600px]"
    >
      {squares.map((square) => (
        <motion.span
          key={square.position}
          aria-hidden="true"
          className={`absolute ${square.style} ${square.position} ${square.size} ${square.desktopOnly ? 'max-lg:hidden' : ''}`}
          animate={{ y: [0, -18, 0], rotate: [0, 90, 180] }}
          transition={{ duration: square.seconds, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Side details, large screens only */}
      <div className="absolute inset-y-0 left-8 hidden flex-col items-center justify-end gap-4 pb-10 text-xs font-semibold lg:flex">
        <a className={`${sideLink} rotate-180 [writing-mode:vertical-rl]`} href="mailto:tanush.panu@gmail.com">
          Email
        </a>
        <a
          className={`${sideLink} rotate-180 [writing-mode:vertical-rl]`}
          href="https://github.com/Goldengamer255"
          target="_blank"
          rel="noopener"
        >
          GitHub
        </a>
        <a
          className={`${sideLink} rotate-180 [writing-mode:vertical-rl]`}
          href="https://www.linkedin.com/in/tanush-panuganti-09126b2b0"
          target="_blank"
          rel="noopener"
        >
          LinkedIn
        </a>
      </div>

      {/* Three pieces: stacked on phones; top left, middle and bottom right on large screens */}
      <motion.div
        className="relative order-1 px-6 pt-6 lg:absolute lg:top-10 lg:left-24 lg:p-0"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.p variants={rise} className="mb-3 text-sm font-semibold text-accent">
          Software engineer
        </motion.p>
        <motion.h1
          variants={rise}
          className="m-0 text-[clamp(3.2rem,min(8vw,19svh),12rem)] leading-[0.95] font-extrabold tracking-tighter text-bright"
        >
          {/* React Bits: letters get heavier and turn green near the cursor */}
          {["Hi, I'm", 'Tanush.'].map((line) => (
            <span key={line} className="block">
              <VariableProximity
                label={line}
                fromFontVariationSettings="'wght' 700"
                toFontVariationSettings="'wght' 900"
                radius={150}
                falloff="gaussian"
                fromColor="#f3f6f1"
                toColor="#86c98a"
                idleWave
              />
            </span>
          ))}
        </motion.h1>
      </motion.div>

      {/* Your cut-out photo, centred, standing in front of the blocks */}
      <motion.div
        className="pointer-events-none relative order-2 mt-4 flex h-[55svh] justify-center lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:h-[80%] xl:h-[90%]"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="relative h-full">
          {blocks.map((block) => (
            <span key={block} aria-hidden="true" className={`absolute ${block}`} />
          ))}
          <img
            src={asset('portrait.webp')}
            alt="Portrait of Tanush"
            width="667"
            height="1384"
            className="relative h-full w-auto saturate-[0.85]"
          />
          {/* Green line along the bottom edge, where the photo ends */}
          <span aria-hidden="true" className="absolute bottom-0 -left-8 -right-8 h-1 bg-accent" />
        </div>
      </motion.div>

      <motion.div
        className="relative order-3 px-6 py-8 lg:absolute lg:right-24 lg:bottom-10 lg:max-w-[18rem] xl:max-w-[24rem] min-[1900px]:max-w-[34rem] lg:p-0 lg:text-right xl:right-32"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.p variants={rise} className="mb-7 text-lg min-[1900px]:text-2xl">
          I'm a Software Engineering (Honours) student at the University of Auckland, building full-stack apps,
          backend services and AI projects. I graduate in 2027.
        </motion.p>
        <motion.div variants={rise} className="mb-6 flex flex-wrap items-center gap-6 lg:justify-end">
          {/* The green line grows when you hover the button */}
          <a
            className="group relative border-2 border-bright px-8 py-3 font-semibold text-bright no-underline transition-colors hover:border-accent"
            href="#projects"
          >
            <span className="absolute top-1/2 -left-5 h-0.5 w-8 bg-accent transition-all duration-300 group-hover:w-11" />
            View work
          </a>
          <a className="font-semibold text-bright underline underline-offset-4 hover:text-accent" href="#contact">
            Get in touch
          </a>
        </motion.div>
        <motion.p variants={rise} className="availability lg:justify-end">
          <span className="dot" aria-hidden="true"></span>Open to internships and graduate roles
        </motion.p>
      </motion.div>
    </section>
  )
}
