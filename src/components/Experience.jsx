import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { timeline } from '../data/experience'
import FloatingSquares from './FloatingSquares'
import PixelEdge from './PixelEdge'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const squares = [
  ['top-[8%] right-[8%]', 'size-9', 'darkOutline', 11],
  ['top-[16%] right-[22%]', 'size-3', 'darkSolid', 8],
  ['top-[34%] left-[3%]', 'size-6', 'darkOutline', 9],
  ['top-[48%] right-[3%]', 'size-4', 'darkSolid', 10],
  ['top-[66%] left-[5%]', 'size-3', 'darkSolid', 7],
  ['top-[76%] right-[5%]', 'size-7', 'darkOutline', 12],
  ['top-[90%] left-[2.5%]', 'size-5', 'darkOutline', 10],
]

export default function Experience() {
  const wrap = useRef(null)
  const line = useRef(null)

  // GSAP: the line draws itself as you scroll ("scrub" ties it to the scrollbar).
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: wrap.current, start: 'top 70%', end: 'bottom 70%', scrub: 0.5 },
        },
      )
    })
  })

  return (
    // A solid green band across the whole screen, to break up the dark page.
    <section id="experience" aria-labelledby="experience-h" className="mx-[calc(50%-50vw)] py-0">
      <PixelEdge />
      <div className="relative isolate bg-accent px-5 py-20 text-main">
        <FloatingSquares squares={squares} />
        <div className="mx-auto max-w-[1160px]">
          <SectionHeading id="experience-h" label="So far" lines={['Experience &', 'education.']} onGreen />
          <div ref={wrap} className="relative pl-6 sm:pl-10">
            <span ref={line} aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 origin-top bg-main" />
            <ol className="list-none border-t-2 border-main">
              {timeline.map((entry) => (
                <Reveal
                  as="li"
                  key={entry.title}
                  from={{ x: -60 }}
                  className="group grid gap-x-8 gap-y-2 border-b-2 border-main px-4 py-8 transition-colors duration-200 hover:bg-main md:grid-cols-[16rem_minmax(0,1fr)]"
                >
                  <p className="text-2xl leading-tight font-extrabold tracking-tight group-hover:text-accent">{entry.when}</p>
                  <div className="group-hover:text-bright">
                    <h3 className="mb-2 text-2xl leading-tight font-extrabold tracking-tight">{entry.title}</h3>
                    <p className="max-w-[40rem] font-medium">{entry.text}</p>
                    {entry.detail && <p className="mt-2 max-w-[40rem] text-[0.95rem]">{entry.detail}</p>}
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
      <PixelEdge flip />
    </section>
  )
}
