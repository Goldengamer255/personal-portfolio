import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { timeline } from '../data/experience'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

gsap.registerPlugin(useGSAP, ScrollTrigger)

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
    <section id="experience" aria-labelledby="experience-h">
      <SectionHeading id="experience-h">Experience and education</SectionHeading>
      <div ref={wrap} className="relative pl-6">
        <span
          ref={line}
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-0.5 origin-top bg-accent"
        />
        <ol className="timeline">
          {timeline.map((entry) => (
            <Reveal as="li" key={entry.title}>
              <p className="when">{entry.when}</p>
              <div>
                <h3>{entry.title}</h3>
                <p>{entry.text}</p>
                {entry.detail && <p className="detail">{entry.detail}</p>}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
